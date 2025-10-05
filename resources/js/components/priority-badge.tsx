import { Badge } from "@/components/ui/badge";

type Priority = "High" | "Medium" | "Low";

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const colorMap: Record<Priority, string> = {
    High: "bg-red-100 text-red-800 border-red-200",
    Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Low: "bg-green-100 text-green-800 border-green-200",
  };

  return (
    <Badge className={`${colorMap[priority]} px-2 py-1 rounded-sm`}>
      {priority}
    </Badge>
  );
}
