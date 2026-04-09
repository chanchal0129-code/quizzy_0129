"use client";

import { History, User, PlusCircle, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "next-themes";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mockHistory = [
  "History of Ancient Rome",
  "Basics of Quantum Physics",
  "French Revolution Overview",
  "Photosynthesis Explained",
  "Machine Learning Basics",
];

export function Sidebar() {
  const { setTheme } = useTheme();

  return (
    <aside className="hidden lg:flex w-64 bg-background border-r flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-black text-2xl tracking-tighter">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
            Q
          </div>
          Quizzy AI
        </Link>
      </div>

      <div className="px-6 mb-8">
        <Button className="w-full justify-start gap-3 h-12 rounded-xl text-foreground bg-accent/50 hover:bg-accent border shadow-sm transition-all" variant="outline">
          <PlusCircle className="w-5 h-5 text-primary" />
          <span className="font-bold">New Quiz</span>
        </Button>
      </div>

      <ScrollArea className="flex-1 px-4">
        <div className="px-2 py-2">
          <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 flex items-center gap-2 px-2">
            <History className="w-3 h-3" /> History
          </h3>
          <div className="space-y-1">
            {mockHistory.map((item, i) => (
              <div
                key={i}
                className="text-sm font-medium px-3 py-3 rounded-xl hover:bg-accent hover:text-accent-foreground cursor-pointer truncate transition-all duration-200 border border-transparent hover:border-border"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>

      <div className="mt-auto p-4 border-t space-y-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="w-full h-12 flex items-center justify-start gap-3 px-4 rounded-xl hover:bg-accent">
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="font-bold text-sm">Theme Settings</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-accent cursor-pointer transition-all">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
            <User className="w-5 h-5 text-primary" />
          </div>
          <span className="text-sm font-bold">Account</span>
        </div>
      </div>
    </aside>
  );
}
