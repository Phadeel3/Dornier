// components/DatePicker.tsx
import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type Props = {
  value?: Date;
  onChange: (date?: Date) => void;
  placeholder?: string;
  disabled?: boolean;
  min?: Date; // minimum selectable date
  max?: Date; // maximum selectable date
  className?: string;
  id?: string;
};

export default function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled,
  min,
  max,
  className,
  id,
}: Props) {
  const label = value ? value.toLocaleDateString() : placeholder;
  const [open, setOpen] = React.useState(false);

  const handleSelect = (date?: Date) => {
    onChange(date);
    setOpen(false); // ✅ close popover after selection
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-[260px] justify-start text-left font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={handleSelect}

          disabled={(date: Date) =>
          {if (min && date < stripTime(min)) return true;
    if (max && date > stripTime(max)) return true;
    return false;}
          }
        />
      </PopoverContent>
    </Popover>
  );
}

function stripTime(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}