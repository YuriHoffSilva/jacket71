import { LucideIcon } from "lucide-react";
import { Button } from "../ui/button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-xl bg-[#2B2B31] border border-[#3A3A42] flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-[#A7A7B0]" />
      </div>
      <h3 className="text-lg font-semibold text-[#F5F5F5] mb-2">{title}</h3>
      <p className="text-sm text-[#A7A7B0] text-center max-w-md mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="bg-[#F5C400] hover:bg-[#FFD84D] text-[#0A0A0A]">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
