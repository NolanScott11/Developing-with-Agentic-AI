import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { phases } from "@/guide";
import { Sidebar } from "@/components/Sidebar";
import { PhaseView } from "@/components/PhaseView";
import { BrandMark } from "@/components/BrandMark";

// Wrap every occurrence of `needle` (already lowercased) inside `root` in a
// <mark class="search-hit">, and return the first one created.
function highlightMatches(root: HTMLElement, needle: string): HTMLElement | null {
  if (!needle) return null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const v = node.nodeValue;
      if (!v || !v.toLowerCase().includes(needle)) return NodeFilter.FILTER_REJECT;
      const tag = node.parentElement?.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "MARK") return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const targets: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) targets.push(n as Text);
  let first: HTMLElement | null = null;
  for (const textNode of targets) {
    const text = textNode.nodeValue || "";
    const lower = text.toLowerCase();
    const frag = document.createDocumentFragment();
    let i = 0;
    let idx = lower.indexOf(needle, i);
    while (idx !== -1) {
      if (idx > i) frag.appendChild(document.createTextNode(text.slice(i, idx)));
      const mark = document.createElement("mark");
      mark.className = "search-hit";
      mark.textContent = text.slice(idx, idx + needle.length);
      frag.appendChild(mark);
      if (!first) first = mark;
      i = idx + needle.length;
      idx = lower.indexOf(needle, i);
    }
    if (i < text.length) frag.appendChild(document.createTextNode(text.slice(i)));
    textNode.parentNode?.replaceChild(frag, textNode);
  }
  return first;
}

// Undo any previously-added highlight marks.
function clearHighlights(root: HTMLElement): void {
  root.querySelectorAll("mark.search-hit").forEach((m) => {
    const parent = m.parentNode;
    if (parent) {
      parent.replaceChild(document.createTextNode(m.textContent || ""), m);
      parent.normalize();
    }
  });
}

// Scroll an element into view, first opening any collapsed <details> ancestors
// so a match that lives inside a dropdown is actually visible (and its highlight shows).
function revealAndScroll(el: HTMLElement): void {
  let node: HTMLElement | null = el;
  while (node) {
    if (node.tagName === "DETAILS") node.setAttribute("open", "");
    node = node.parentElement;
  }
  el.scrollIntoView({ behavior: "auto", block: "center" });
}

export default function App() {
  const [activeId, setActiveId] = useState(phases[0].id);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const [pendingSearch, setPendingSearch] = useState<string | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const prevActiveRef = useRef(activeId);

  const activeIndex = phases.findIndex((p) => p.id === activeId);
  const phase = phases[activeIndex];
  const prev = activeIndex > 0 ? phases[activeIndex - 1] : undefined;
  const next =
    activeIndex < phases.length - 1 ? phases[activeIndex + 1] : undefined;

  const isDone = useMemo(
    () => (id: string) => !!completed[id],
    [completed]
  );

  function selectPhase(id: string, scrollTo?: string) {
    setActiveId(id);
    setScrollTarget(scrollTo ?? null);
    setPendingSearch(null);
    setMobileOpen(false);
  }

  // Jump to a search result: open the phase, then scroll to the first match.
  // The search panel and highlights stay until the user clears the search.
  function searchSelect(id: string, query: string) {
    setActiveId(id);
    setScrollTarget(null);
    setPendingSearch(query);
    setMobileOpen(false);
  }

  // Clearing the search (the × button) removes the highlights too.
  function clearSearch() {
    setPendingSearch(null);
  }

  function setComplete(id: string, value: boolean) {
    setCompleted((current) => ({ ...current, [id]: value }));
  }

  // On phase change: jump to a requested section if one was given, else to the top.
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const phaseChanged = prevActiveRef.current !== activeId;
    prevActiveRef.current = activeId;
    clearHighlights(main);
    if (scrollTarget) {
      const el = main.querySelector<HTMLElement>("#" + CSS.escape(scrollTarget));
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    if (pendingSearch) {
      const needle = pendingSearch.toLowerCase();
      const legacy = main.querySelector<HTMLElement>(".legacy");
      const firstHit = legacy ? highlightMatches(legacy, needle) : null;
      if (firstHit) {
        revealAndScroll(firstHit);
        return;
      }
      const els = main.querySelectorAll<HTMLElement>(
        ".legacy p, .legacy li, .legacy h1, .legacy h2, .legacy h3, .legacy h4, .legacy td, .legacy .sds-prompt, .legacy pre, .legacy summary, .legacy .lu-title"
      );
      for (const el of Array.from(els)) {
        if ((el.textContent || "").toLowerCase().includes(needle)) {
          revealAndScroll(el);
          return;
        }
      }
    }
    // Only reset the scroll when the phase actually changed — not when the
    // search is simply cleared (so the reader stays where they are).
    if (phaseChanged) main.scrollTo({ top: 0, behavior: "auto" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, pendingSearch]);

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Desktop sidebar */}
      <div className="hidden w-[300px] flex-none lg:block">
        <Sidebar
          phases={phases}
          activeId={activeId}
          onSelect={selectPhase}
          onSearchSelect={searchSelect}
          onClearSearch={clearSearch}
          isDone={isDone}
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/30"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div className="absolute left-0 top-0 h-full w-[300px] max-w-[85vw] shadow-lg">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary"
            >
              <X className="h-5 w-5" />
            </button>
            <Sidebar
              phases={phases}
              activeId={activeId}
              onSelect={selectPhase}
              isDone={isDone}
            />
          </div>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-secondary"
          >
            <Menu className="h-5 w-5" />
          </button>
          <BrandMark className="h-7 w-7" />
          <span className="font-display text-[0.98rem]">Software Lifecycle</span>
        </div>

        <main ref={mainRef} className="thin-scroll flex-1 overflow-y-auto">
          <PhaseView
            key={phase.id}
            phase={phase}
            complete={!!completed[phase.id]}
            onSetComplete={setComplete}
            prev={prev}
            next={next}
            onNavigate={selectPhase}
          />
        </main>
      </div>
    </div>
  );
}
