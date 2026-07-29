import { useMemo, useState } from "react";
import { Check, Search as SearchIcon, X } from "lucide-react";
import { groupOrder, type Phase } from "@/guide";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/utils";

type Props = {
  phases: Phase[];
  activeId: string;
  onSelect: (id: string) => void;
  onSearchSelect: (id: string, query: string) => void;
  onClearSearch: () => void;
  isDone: (id: string) => boolean;
};

// Strip HTML to plain, searchable text (runs once per phase, memoized).
function htmlToText(html: string): string {
  const el = document.createElement("div");
  el.innerHTML = html;
  return (el.textContent || "").replace(/\s+/g, " ").trim();
}

type Result = {
  id: string;
  title: string;
  pre: string;
  mid: string;
  post: string;
  key: string;
};

export function Sidebar({
  phases,
  activeId,
  onSelect,
  onSearchSelect,
  onClearSearch,
  isDone,
}: Props) {
  const [query, setQuery] = useState("");

  // Progress reflects only the 7 core lifecycle phases (Idea → Maintain),
  // so completing those seven reads as 100%.
  const lifecyclePhases = phases.filter((p) => p.group === "The lifecycle");
  const totalCount = lifecyclePhases.length;
  const doneCount = lifecyclePhases.filter((p) => isDone(p.id)).length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  // Full-text index of every phase.
  const index = useMemo(
    () => phases.map((p) => ({ id: p.id, title: p.title, text: htmlToText(p.html) })),
    [phases]
  );

  // Search across the whole guide, returning snippets (up to 2 per phase, 30 total).
  const q = query.trim();
  const results = useMemo<Result[]>(() => {
    const needle = q.toLowerCase();
    if (needle.length < 2) return [];
    const out: Result[] = [];
    for (const item of index) {
      const lc = item.text.toLowerCase();
      let from = 0;
      let perPhase = 0;
      while (perPhase < 2) {
        const idx = lc.indexOf(needle, from);
        if (idx === -1) break;
        const start = Math.max(0, idx - 45);
        const end = Math.min(item.text.length, idx + needle.length + 70);
        out.push({
          id: item.id,
          title: item.title,
          pre: (start > 0 ? "… " : "") + item.text.slice(start, idx),
          mid: item.text.slice(idx, idx + needle.length),
          post: item.text.slice(idx + needle.length, end) + (end < item.text.length ? " …" : ""),
          key: item.id + ":" + idx,
        });
        from = idx + needle.length;
        perPhase++;
        if (out.length >= 30) break;
      }
      if (out.length >= 30) break;
    }
    return out;
  }, [index, q]);

  const searching = q.length >= 2;

  // progress ring geometry
  const R = 20;
  const C = 2 * Math.PI * R;

  return (
    <aside className="flex h-full w-full flex-col border-r border-border bg-card">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 pt-6">
        <BrandMark className="h-9 w-9 flex-none" />
        <div className="leading-tight">
          <div className="font-display text-[1.02rem]">Software Lifecycle</div>
          <div className="text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground">
            Building with agentic AI
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mx-6 mt-5 flex items-center gap-3 rounded-lg border border-border bg-secondary/50 px-4 py-3">
        <svg width="48" height="48" viewBox="0 0 48 48" className="flex-none">
          <circle cx="24" cy="24" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
          <circle
            cx="24"
            cy="24"
            r={R}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C - (C * pct) / 100}
            transform="rotate(-90 24 24)"
            style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.4,0,.2,1)" }}
          />
          <text
            x="24"
            y="24"
            textAnchor="middle"
            dominantBaseline="central"
            className="tnum"
            style={{
              fontSize: "12px",
              fontWeight: 600,
              fill: "hsl(var(--foreground))",
              fontFamily: "Instrument Sans, sans-serif",
            }}
          >
            {pct}%
          </text>
        </svg>
        <div className="leading-tight">
          <div className="font-display text-[1.05rem]">
            {doneCount} of {totalCount}
          </div>
          <div className="text-[0.76rem] text-muted-foreground">phases complete</div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mx-6 mt-4">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the whole guide…"
          className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-9 text-[0.85rem] outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onClearSearch();
            }}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {searching ? (
        /* Full-text results */
        <div className="thin-scroll mt-4 flex-1 overflow-y-auto px-3 pb-8">
          <div className="px-3 pb-2 pt-1 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            {results.length} result{results.length === 1 ? "" : "s"}
          </div>
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-[0.85rem] text-muted-foreground">
              No matches for “{q}”.
            </p>
          ) : (
            results.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => onSearchSelect(r.id, q)}
                className="mb-1.5 block w-full rounded-md border border-border bg-background px-3 py-2 text-left transition-colors hover:border-primary/40 hover:bg-secondary/60"
              >
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-primary">
                  {r.title}
                </span>
                <span className="mt-0.5 block text-[0.82rem] leading-snug text-muted-foreground">
                  {r.pre}
                  <strong className="font-semibold text-foreground">{r.mid}</strong>
                  {r.post}
                </span>
              </button>
            ))
          )}
        </div>
      ) : (
        /* Section navigation */
        <nav className="thin-scroll mt-4 flex-1 overflow-y-auto px-3 pb-8">
          {groupOrder.map((group) => {
            const items = phases.filter((p) => p.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="mb-3">
                <div className="px-3 pb-1 pt-3 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {group}
                </div>
                {items.map((p) => {
                  const active = p.id === activeId;
                  const done = isDone(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelect(p.id)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-[0.9rem] transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-secondary/70"
                      )}
                    >
                      <span
                        className={cn(
                          "tnum flex h-6 w-6 flex-none items-center justify-center rounded-full border text-[0.72rem] font-semibold transition-colors",
                          active
                            ? "border-primary-foreground/50 text-primary-foreground"
                            : done
                            ? "border-success bg-success text-white"
                            : "border-border text-muted-foreground"
                        )}
                      >
                        {done && !active ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        ) : p.num == null ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                        ) : (
                          p.num
                        )}
                      </span>
                      <span className={cn("truncate", active && "font-medium")}>
                        {p.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>
      )}
    </aside>
  );
}
