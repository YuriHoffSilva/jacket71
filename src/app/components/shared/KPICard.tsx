import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  color: string;
}

export function KPICard({ title, value, change, trend, icon: Icon, color }: KPICardProps) {
  return (
    <Card className="bg-[#1F1F22] border-[#3A3A42] hover:border-[#F5C400]/20 transition-all">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: `${color}15`,
              border: `1px solid ${color}30`,
            }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          {change && (
            <Badge
              variant="outline"
              className={
                trend === "up"
                  ? "bg-[#22C55E]/10 border-[#22C55E]/20 text-[#22C55E]"
                  : "bg-[#EF4444]/10 border-[#EF4444]/20 text-[#EF4444]"
              }
            >
              {change}
            </Badge>
          )}
        </div>
        <div>
          <p className="text-sm text-[#A7A7B0] mb-1">{title}</p>
          <p className="text-2xl font-bold text-[#F5F5F5]">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
