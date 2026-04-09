import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-center space-y-4">
         <Skeleton className="h-12 w-48 mx-auto rounded-xl" />
         <Skeleton className="h-4 w-32 mx-auto rounded-lg" />
      </div>

      <div className="w-full max-w-4xl space-y-8">
        <Skeleton className="h-[300px] w-full rounded-[2rem]" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
      </div>
      
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" />
        </div>
        <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Generating your quiz...</p>
      </div>
    </div>
  );
}
