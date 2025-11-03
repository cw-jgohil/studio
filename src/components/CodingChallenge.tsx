"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScoreDisplay } from '@/components/ScoreDisplay';
import { Skeleton } from '@/components/ui/skeleton';
import { CheckCircle2, XCircle, Loader2, Play } from 'lucide-react';

interface TestCase {
    id: number;
    name: string;
}

interface TestResult extends TestCase {
    status: 'passed' | 'failed';
}

interface CodingChallengeProps {
    starterCode: string;
    testCases: TestCase[];
}

const runTests = (code: string, testCases: TestCase[]): Promise<TestResult[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const results = testCases.map(tc => {
                const success = Math.random() > 0.3 && (code.includes('for') || code.includes('while'));
                return {
                    ...tc,
                    status: success ? 'passed' : 'failed',
                };
            });
            resolve(results);
        }, 1500);
    });
};

export function CodingChallenge({ starterCode, testCases }: CodingChallengeProps) {
    const [code, setCode] = useState(starterCode);
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<TestResult[]>([]);
    const [score, setScore] = useState(0);

    const handleRunTests = async () => {
        setIsLoading(true);
        setResults([]);
        setScore(0);
        const testResults = await runTests(code, testCases);
        setResults(testResults);
        
        const passedTests = testResults.filter(r => r.status === 'passed').length;
        const newScore = Math.round((passedTests / testCases.length) * 100);
        setScore(newScore);

        setIsLoading(false);
    };
    
    return (
        <div className="space-y-4">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Code Editor</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Write your code here..."
                        className="font-code text-base h-80 lg:h-96 bg-muted/50 border-border focus-visible:ring-primary"
                        aria-label="Code Editor"
                    />
                    <Button onClick={handleRunTests} disabled={isLoading} className="mt-4 w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6 rounded-lg">
                        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Play className="mr-2 h-5 w-5" />}
                        Run Tests
                    </Button>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="md:col-span-2 shadow-lg">
                    <CardHeader>
                        <CardTitle>Test Results</CardTitle>
                    </CardHeader>
                    <CardContent className="min-h-[265px]">
                        {isLoading && (
                            <div className="space-y-4 pt-2">
                                {testCases.map(tc => (
                                    <div key={tc.id} className="flex items-center space-x-4">
                                        <Skeleton className="h-6 w-6 rounded-full" />
                                        <Skeleton className="h-4 flex-grow" />
                                    </div>
                                ))}
                            </div>
                        )}
                        {!isLoading && results.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                               <p className="text-lg">Your results will appear here.</p>
                               <p>Click "Run Tests" to evaluate your code.</p>
                            </div>
                        )}
                        {!isLoading && results.length > 0 && (
                            <ul className="space-y-3">
                                {results.map(result => (
                                    <li key={result.id} className="flex items-center gap-3 text-base">
                                        {result.status === 'passed' ? (
                                            <CheckCircle2 className="text-primary h-5 w-5" />
                                        ) : (
                                            <XCircle className="text-destructive h-5 w-5" />
                                        )}
                                        <span className={result.status === 'failed' ? 'text-destructive/80' : 'text-foreground'}>{result.name}</span>
                                        <span className={`ml-auto text-sm font-semibold px-2 py-0.5 rounded-full ${result.status === 'passed' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}>
                                            {result.status.toUpperCase()}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>
                <div className="md:col-span-1">
                    <ScoreDisplay score={score} />
                </div>
            </div>
        </div>
    );
}
