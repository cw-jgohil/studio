import { ProblemViewer } from '@/components/ProblemViewer';
import { CodingChallenge } from '@/components/CodingChallenge';

const problem = {
  title: 'Two Sum',
  description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
  examples: [
    {
      input: 'nums = [2, 7, 11, 15], target = 9',
      output: '[0, 1]',
      explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
    },
    {
      input: 'nums = [3, 2, 4], target = 6',
      output: '[1, 2]',
      explanation: '',
    },
    {
      input: 'nums = [3, 3], target = 6',
      output: '[0, 1]',
      explanation: '',
    },
  ],
  testCases: [
    { id: 1, name: "Example 1", input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
    { id: 2, name: "Example 2", input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] },
    { id: 3, name: "Example 3", input: { nums: [3, 3], target: 6 }, expected: [0, 1] },
    { id: 4, name: "Hidden Test Case 1", input: { nums: [-1, -2, -3, -4, -5], target: -8 }, expected: [2, 4] },
    { id: 5, name: "Hidden Test Case 2", input: { nums: [0, 4, 3, 0], target: 0 }, expected: [0, 3] },
    { id: 6, name: "Handles edge cases", input: { nums: [5, 2, 1, 4, 3, 6], target: 10 }, expected: [3, 5] },
  ],
  starterCode: `function twoSum(nums, target) {\n  // Write your code here\n\n};`
};

export default function Home() {
  return (
    <div className="bg-background min-h-screen font-body text-foreground">
      <header className="p-4 border-b border-border flex items-center justify-between shadow-md sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="flex items-center gap-3">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary h-7 w-7"
            >
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            <h1 className="text-2xl font-bold font-headline">
              <span className="text-foreground">Code</span>
              <span className="text-primary">Check</span>
            </h1>
        </div>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-5 gap-4 p-4">
        <div className="lg:col-span-2">
          <ProblemViewer problem={problem} />
        </div>
        <div className="lg:col-span-3">
          <CodingChallenge testCases={problem.testCases} starterCode={problem.starterCode} />
        </div>
      </main>
    </div>
  );
}
