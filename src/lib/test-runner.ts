export interface TestCase {
    id: number;
    name: string;
    input: any;
    expected: any;
}

export interface TestCaseResult extends TestCase {
    status: 'passed' | 'failed' | 'error';
    actual?: any;
    error?: string;
}

function deepEqual(a: any, b: any): boolean {
    if (a === b) return true;

    if (a && b && typeof a === 'object' && typeof b === 'object') {
        if (Array.isArray(a) !== Array.isArray(b)) return false;

        if(Array.isArray(a)) {
            if (a.length !== b.length) return false;
            // Sort arrays of numbers before comparing
            const sortedA = [...a].sort();
            const sortedB = [...b].sort();
            for (let i = 0; i < sortedA.length; i++) {
                if (!deepEqual(sortedA[i], sortedB[i])) return false;
            }
            return true;
        }

        const keysA = Object.keys(a);
        const keysB = Object.keys(b);

        if (keysA.length !== keysB.length) return false;

        for (const key of keysA) {
            if (!keysB.includes(key) || !deepEqual(a[key], b[key])) return false;
        }

        return true;
    }

    return false;
}


self.onmessage = (event: MessageEvent<{ code: string; testCases: TestCase[] }>) => {
    const { code, testCases } = event.data;

    const fullCode = `
        ${code}
        
        self.onmessage = function(e) {
            const { input, funcName } = e.data;
            try {
                const result = eval(funcName)(...Object.values(input));
                self.postMessage({ result });
            } catch (error) {
                self.postMessage({ error: error.message });
            }
        }
    `;

    const results: TestCaseResult[] = [];
    const blob = new Blob([fullCode], { type: 'application/javascript' });
    const objectURL = URL.createObjectURL(blob);
    
    let completedTests = 0;

    const funcNameMatch = code.match(/function\s+([a-zA-Z0-9_]+)\s*\(/);
    if (!funcNameMatch) {
        // Handle error - function name not found
        const errorResult: TestCaseResult[] = testCases.map(tc => ({
            ...tc,
            status: 'error',
            error: 'Could not find a function declaration in your code.'
        }));
        self.postMessage(errorResult);
        return;
    }
    const funcName = funcNameMatch[1];


    testCases.forEach(tc => {
        const testWorker = new Worker(objectURL);

        const timeout = setTimeout(() => {
            testWorker.terminate();
            results.push({ ...tc, status: 'error', error: 'Test timed out' });
            completedTests++;
            if (completedTests === testCases.length) {
                self.postMessage(results);
            }
        }, 2000);

        testWorker.onmessage = (e) => {
            clearTimeout(timeout);
            const { result, error } = e.data;
            if (error) {
                results.push({ ...tc, status: 'error', error });
            } else {
                const passed = deepEqual(result, tc.expected);
                results.push({ ...tc, status: passed ? 'passed' : 'failed', actual: result });
            }
            completedTests++;
            if (completedTests === testCases.length) {
                self.postMessage(results.sort((a,b) => a.id - b.id));
            }
            testWorker.terminate();
        };

        testWorker.onerror = (e) => {
             clearTimeout(timeout);
             results.push({ ...tc, status: 'error', error: e.message });
             completedTests++;
             if (completedTests === testCases.length) {
                self.postMessage(results.sort((a,b) => a.id - b.id));
             }
             testWorker.terminate();
        };

        testWorker.postMessage({ input: tc.input, funcName });
    });
};
