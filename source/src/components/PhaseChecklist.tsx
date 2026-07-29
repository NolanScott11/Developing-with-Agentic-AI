import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  checked: boolean[];
  onToggle: (index: number) => void;
};

/** Interactive "what done looks like" checklist. Feeds sidebar progress. */
export function PhaseChecklist({ items, checked, onToggle }: Props) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => {
        const isChecked = checked[i] ?? false;
        return (
          <li key={item}>
            <button
              type="button"
              onClick={() => onToggle(i)}
              aria-pressed={isChecked}
              className={cn(
                "group flex w-full items-start gap-3 rounded-md border px-4 py-3 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isChecked
                  ? "border-success/30 bg-success-soft/60"
                  : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40"
              )}
            >
              <span
                className={cn(
                  "mt-[1px] flex h-5 w-5 flex-none items-center justify-center rounded-[5px] border transition-colors",
                  isChecked
                    ? "border-success bg-success text-white"
                    : "border-border bg-background group-hover:border-primary/50"
                )}
              >
                {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span
                className={cn(
                  "text-[0.94rem] leading-snug",
                  isChecked && "text-muted-foreground line-through"
                )}
              >
                {item}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
