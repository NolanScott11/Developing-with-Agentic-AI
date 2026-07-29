import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Phase } from "@/phase-content";

type Props = {
  phase: Phase;
  /** whether this phase is marked complete (drives the sidebar) */
  complete: boolean;
  onSetComplete: (id: string, value: boolean) => void;
  prev?: Phase;
  next?: Phase;
  onNavigate: (id: string, scrollTo?: string) => void;
};

// The clean brand mark injected in place of Phase 0's gradient rocket.
const MARK = `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="The Software Lifecycle Guide">
  <rect x="3" y="3" width="34" height="34" rx="9" stroke="hsl(var(--primary))" stroke-width="2.5"/>
  <path d="M27 15.5a8 8 0 1 0 1.2 7.3" stroke="hsl(var(--primary))" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M27.5 11.5 L27.8 16 L23.3 15.7 Z" fill="hsl(var(--ochre))"/>
</svg>`;

export function PhaseView({
  phase,
  complete,
  onSetComplete,
  prev,
  next,
  onNavigate,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // Wire up the behaviors of the injected (verbatim) guide markup.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // Replace Phase 0's gradient rocket with the clean green mark.
    const rocket = root.querySelector<HTMLElement>(".rockewrap");
    if (rocket) rocket.innerHTML = MARK;

    // Plan/Build/Review/Verify pill nav → smooth-scroll to the beat.
    const pills = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".miniloop button[data-beat]")
    );
    pills.forEach((btn, i) => {
      if (i === 0) btn.classList.add("sel");
      btn.addEventListener("click", () => {
        pills.forEach((b) => b.classList.remove("sel"));
        btn.classList.add("sel");
        const id = btn.getAttribute("data-beat");
        const target = id && root.querySelector("#" + CSS.escape(id));
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Checklist items toggle.
    root.querySelectorAll<HTMLElement>(".checklist li").forEach((li) => {
      li.addEventListener("click", () => li.classList.toggle("checked"));
    });

    // Copy-to-clipboard on prompts and code blocks.
    root.querySelectorAll<HTMLElement>("[data-copy]").forEach((el) => {
      el.setAttribute("title", "Click to copy");
      el.addEventListener("click", () => {
        const text = el.innerText;
        navigator.clipboard?.writeText(text).then(() => {
          const prevOutline = el.style.outline;
          el.style.outline = "2px solid hsl(var(--success))";
          window.setTimeout(() => (el.style.outline = prevOutline), 700);
        });
      });
    });

    // In-content "Learn how" links jump to the target chapter.
    root.querySelectorAll<HTMLElement>("[data-goto]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const id = el.getAttribute("data-goto");
        const scrollTo = el.getAttribute("data-scroll") || undefined;
        if (id) onNavigate(id, scrollTo);
      });
    });

    // Mark-phase-complete button ↔ sidebar progress.
    const mark = root.querySelector<HTMLButtonElement>("[data-mark]");
    if (mark) {
      const label = mark.textContent || "Mark phase complete";
      const paint = (done: boolean) => {
        mark.classList.toggle("done", done);
        mark.textContent = done ? "✓ Phase complete" : label;
      };
      paint(complete);
      mark.addEventListener("click", () => {
        const next = !mark.classList.contains("done");
        paint(next);
        onSetComplete(phase.id, next);
      });
    }
    // Effect intentionally runs once per phase mount (component is keyed by id).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase.id]);

  return (
    <article className="mx-auto w-full max-w-[780px] px-6 py-10 md:px-10 lg:py-14">
      <div className="legacy" ref={ref} dangerouslySetInnerHTML={{ __html: phase.html }} />

      {/* Prev / Next (replaces the original in-page pagenav) */}
      <nav className="mt-12 flex items-stretch gap-4 border-t border-border pt-8">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.id)}
            className="group flex flex-1 items-center gap-3 rounded-lg border border-border bg-card px-5 py-4 text-left transition-colors hover:border-primary/40 hover:bg-secondary/40"
          >
            <ArrowLeft className="h-5 w-5 flex-none text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
            <span>
              <span className="kicker block">Previous</span>
              <span className="font-display text-[1.02rem]">{prev.title}</span>
            </span>
          </button>
        ) : (
          <span className="flex-1" />
        )}
        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="group flex flex-1 items-center justify-end gap-3 rounded-lg border border-border bg-card px-5 py-4 text-right transition-colors hover:border-primary/40 hover:bg-secondary/40"
          >
            <span>
              <span className="kicker block">Next</span>
              <span className="font-display text-[1.02rem]">{next.title}</span>
            </span>
            <ArrowRight className="h-5 w-5 flex-none text-primary transition-transform group-hover:translate-x-0.5" />
          </button>
        ) : (
          <span className="flex-1" />
        )}
      </nav>
    </article>
  );
}
