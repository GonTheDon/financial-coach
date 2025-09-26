"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "../../lib/utils";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;

export const PopoverContent = ({ className, ...props }: PopoverPrimitive.PopoverContentProps) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      className={cn(
        "z-50 w-72 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-xl",
        className,
      )}
      sideOffset={8}
      {...props}
    />
  </PopoverPrimitive.Portal>
);
