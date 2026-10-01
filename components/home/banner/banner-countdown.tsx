"use client";

import useCountDown from "@/hooks/use-countdown";
import { cn } from "@/lib/utils";
import { memo } from "react";

type BannerCountdownProps = {
  endDate?: Date;
  className?: string;
};

function BannerCountDown({ endDate, className }: BannerCountdownProps) {
  const units = useCountDown(endDate);

  return (
    <div className={cn("flex flex-wrap gap-6", className)}>
      {units.map((u) => (
        <div key={u.label} className="flex items-center gap-3">
          <BannerUnit unit={u} />
        </div>
      ))}
    </div>
  );
}

function BannerUnit({ unit }: { unit: { label: string; value: number } }) {
  return (
    <div className="flex flex-col justify-center items-center text-primary bg-white rounded-full size-15.5">
      <span className="font-bold tabular-nums text-semibold">
        {String(unit.value).padStart(2, "0")}
      </span>
      <span className="text-[11px] text-muted-foreground tracking-wide">
        {unit.label}
      </span>
    </div>
  );
}

export default memo(BannerCountDown);
