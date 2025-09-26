import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export const Badge = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border border-transparent bg-brand/10 px-3 py-1 text-xs font-medium text-brand",
      className,
    )}
    {...props}
  />
);

Badge.displayName = "Badge";
