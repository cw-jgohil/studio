import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Problem {
  title: string;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
}

interface ProblemViewerProps {
  problem: Problem;
}

export function ProblemViewer({ problem }: ProblemViewerProps) {
  return (
    <Card className="h-full max-h-[calc(100vh-100px)] overflow-y-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-primary">{problem.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <CardDescription className="text-base whitespace-pre-wrap text-foreground/80 leading-relaxed">{problem.description}</CardDescription>
        <Separator />
        <div>
          <h3 className="font-semibold text-lg mb-4">Examples</h3>
          <div className="space-y-6">
            {problem.examples.map((example, index) => (
              <div key={index}>
                <p className="font-medium text-foreground mb-2">Example {index + 1}:</p>
                <div className="bg-muted p-4 rounded-md font-code text-sm space-y-2 border border-border">
                  <p><span className="font-semibold text-primary/90">Input:</span> {example.input}</p>
                  <p><span className="font-semibold text-primary/90">Output:</span> {example.output}</p>
                  {example.explanation && <p><span className="font-semibold text-muted-foreground">Explanation:</span> {example.explanation}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
