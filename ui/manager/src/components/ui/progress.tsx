import * as React from "react";
import { cn } from "@/lib/utils";
import { Progress as ProgressPrimitive } from "radix-ui";
import { useActivity } from "@/lib/motion";

function Progress({
  className,
  value,
  sampleInterval,
  indicatorClassName,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  sampleInterval?: number;
  indicatorClassName?: string;
}) {
  const indeterminate = value == null;
  const { ref, active } = useActivity<HTMLDivElement>(indeterminate);
  return (
    <ProgressPrimitive.Root
      ref={ref}
      data-slot="progress"
      value={value}
      data-motion-active={active}
      className={cn(
        "group/progress relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full bg-primary",
          indeterminate
            ? "w-1/3 animate-progress-indeterminate group-data-[motion-active=false]/progress:paused motion-reduce:animate-none motion-reduce:translate-x-full"
            : "w-full transition-transform motion-reduce:transition-none",
          !indeterminate && (sampleInterval
            ? "duration-(--download-sample-duration) ease-linear"
            : "duration-(--motion-ui) ease-(--motion-ease-out)"),
          indicatorClassName,
        )}
        style={
          {
            ...(!indeterminate && { transform: `translateX(-${100 - (value || 0)}%)` }),
            "--download-sample-duration": `${sampleInterval || 0}ms`,
          } as React.CSSProperties
        }
      />
    </ProgressPrimitive.Root>
  );
}

function CircularProgress({
  value,
  className,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      {...props}
      data-slot="circular-progress"
      value={value}
      className={cn(
        "relative size-10 rounded-full bg-foreground/15 mask-[radial-gradient(farthest-side,transparent_calc(100%-2px),black_0)]",
        className,
      )}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "absolute inset-0 rounded-full",
          value == null && "motion-safe:animate-spin",
        )}
        style={{
          background: `conic-gradient(currentColor ${value ?? 25}%, transparent 0)`,
        }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress, CircularProgress };
