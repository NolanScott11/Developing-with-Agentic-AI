import { Compass, Hammer, Search, ShieldCheck } from "lucide-react";
import type { Beat } from "@/data/phases";
import { cn } from "@/lib/utils";

const ICONS = {
  Plan: Compass,
  Build: Hammer,
  Review: Search,
  Verify: ShieldCheck,
} as const;

/**
 * The four-beat loop — Plan → Build → Review → Verify — rendered as a
 * horizontal step tracker on desktop (connectors + nodes), stacking on mobile.
 * Modeled on the reference step-progress designs, in the guide's own palette.
 */
export function StepTracker({ beats }: { beats: Beat[] }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {beats.map((beat, i) => {
          const Icon = ICONS[beat.key];
          const isLast = i === beats.length - 1;
          return (
            <div key={beat.key} className="relative">
              {/* connector line to the next node (desktop only) */}
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute left-[calc(50%+28px)] right-[calc(-50%+28px)] top-6 hidden h-[2px] bg-primary/25 lg:block"
                />
              )}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="kicker tnum text-primary/70">
                    0{i + 1}
                  </span>
                  <span className="font-display text-lg leading-none">
                    {beat.key}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 text-[0.9rem] leading-relaxed text-muted-foreground",
                    "max-w-[26ch]"
                  )}
                >
                  {beat.summary}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
