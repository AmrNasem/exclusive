"use client";

import useCountDown from "@/hooks/use-countdown";
import { cn } from "@/lib/utils";
import { memo } from "react";

type FlashSalesCountdownProps = {
  endDate?: Date;
  className?: string;
};

function FlashSalesCountDown({ endDate, className }: FlashSalesCountdownProps) {
  const units = useCountDown(endDate);

  return (
    <div className={cn("flex sflex-wrap gap-4", className)}>
      {units.map((u, index) => (
        <div key={u.label} className="flex items-center gap-4">
          <FlashSalesUnit unit={u} />
          {index < units.length - 1 && (
            <span className="text-secondary font-bold text-2xl">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

function FlashSalesUnit({ unit }: { unit: { label: string; value: number } }) {
  return (
    <div className="flex flex-col justify-center items-center text-primary">
      <span className="text-muted-foreground tracking-wide text-xs">
        {unit.label}
      </span>
      <span className="font-bold text-2xl md:text-[32px] tabular-nums text-semibold">
        {String(unit.value).padStart(2, "0")}
      </span>
    </div>
  );
}

export default memo(FlashSalesCountDown);
