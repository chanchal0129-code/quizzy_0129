"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function HistoryList() {
  const history = useQuery(api.history.getHistory);
  const router = useRouter();

  if (history === undefined) {
    return (
      <div className="flex justify-center p-4">
        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="text-xs text-muted-foreground text-center p-4">
        No history yet. Generate something!
      </div>
    );
  }

  const navigateToHistory = (id: string, mode: "quiz" | "flashcard", data: any) => {
    const encoded = encodeURIComponent(JSON.stringify(data));
    router.push(`/${mode}?data=${encoded}`);
  };

  return (
    <div className="space-y-1">
      {history.map((item) => (
        <div
          key={item._id}
          onClick={() => navigateToHistory(item._id, item.mode, item.data)}
          className="text-sm font-medium px-3 py-3 rounded-xl hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all duration-200 border border-transparent hover:border-border"
        >
          <div className="truncate mb-1">{item.topic}</div>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
            <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded-md">
              {item.mode}
            </span>
            <span>{new Date(item.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
