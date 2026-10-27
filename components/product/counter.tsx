"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";

function Counter({max}: {max?: number}) {
  const [count, setCount] = useState(1);

  return (
    <div className="flex rounded-sm">
      <Button
        variant="secondary"
        onClick={() => setCount((prev) => Math.max(prev - 1, 1))}
        className="rounded-e-none px-2 disabled:opacity-70 disabled:hover:bg-secondary"
        disabled={count <= 1}
      >
        <Minus className="size-4" />
      </Button>
      <span className="border-y border-[#E5E5E5] text-sm px-6 flex items-center justify-center">{count}</span>
      <Button
        variant="secondary"
        onClick={() => setCount((prev) => (max !== undefined ? Math.min(prev + 1, max) : prev + 1))}
        className="rounded-s-none px-2 disabled:opacity-70 disabled:hover:bg-secondary"
        disabled={max !== undefined && count >= max}
      >
        <Plus className="size-4" />
      </Button>
    </div>
  );
}

export default Counter;
