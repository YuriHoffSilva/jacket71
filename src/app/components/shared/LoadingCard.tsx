import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function LoadingCard() {
  return (
    <Card className="bg-[#1F1F22] border-[#3A3A42]">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-lg bg-[#2B2B31]" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32 bg-[#2B2B31]" />
            <Skeleton className="h-3 w-24 bg-[#2B2B31]" />
          </div>
        </div>
        <Skeleton className="h-8 w-full bg-[#2B2B31]" />
        <div className="flex gap-2">
          <Skeleton className="h-9 flex-1 bg-[#2B2B31]" />
          <Skeleton className="h-9 flex-1 bg-[#2B2B31]" />
        </div>
      </CardContent>
    </Card>
  );
}
