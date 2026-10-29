"use client";

import { Dispatch, SetStateAction } from "react";
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";

function Counter({
  max,
  value,
  setValue,
}: {
  max?: number;
  value: number;
  setValue: Dispatch<SetStateAction<number>>;
}) {
  return (
    <div className="flex rounded-sm">
      <Button
        variant="secondary"
        onClick={() => setValue((prev) => Math.max(prev - 1, 1))}
        className="rounded-e-none px-2 disabled:opacity-70 disabled:hover:bg-secondary"
        disabled={value <= 1}
      >
        <Minus className="size-4" />
      </Button>
      <span className="border-y border-[#E5E5E5] text-sm px-6 flex items-center justify-center">
        {value}
      </span>
      <Button
        variant="secondary"
        onClick={() =>
          setValue((prev) =>
            max !== undefined ? Math.min(prev + 1, max) : prev + 1,
          )
        }
        className="rounded-s-none px-2 disabled:opacity-70 disabled:hover:bg-secondary"
        disabled={max !== undefined && value >= max}
      >
        <Plus className="size-4" />
      </Button>
    </div>
  );
}

export default Counter;
