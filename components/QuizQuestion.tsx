"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedOption: number | null;
  onSelect: (index: number) => void;
}

export function QuizQuestion({ question, options, selectedOption, onSelect }: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <Card className="p-8 md:p-12 text-center border-2 border-border/50 shadow-sm bg-card/50">
        <h2 className="text-2xl md:text-3xl font-medium leading-relaxed">
          {question}
        </h2>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            className={cn(
              "h-20 text-lg flex items-center justify-start gap-4 px-6 border-2 transition-all hover:scale-[1.02]",
              selectedOption === index 
                ? "border-primary bg-primary/5 text-primary" 
                : "hover:border-primary/50"
            )}
            onClick={() => onSelect(index)}
          >
            <span className="font-bold text-muted-foreground w-6">{letters[index]}.</span>
            <span className="truncate">{option}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
