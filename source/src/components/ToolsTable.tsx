import type { Tool } from "@/data/phases";

/** Tool / What it does here / Reach for it when — a calm editorial table. */
export function ToolsTable({ tools }: { tools: Tool[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[0.92rem]">
          <thead>
            <tr className="border-b border-border bg-secondary/60">
              <th className="kicker px-5 py-3 font-semibold">Tool</th>
              <th className="kicker px-5 py-3 font-semibold">What it does here</th>
              <th className="kicker px-5 py-3 font-semibold">Reach for it when…</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t, i) => (
              <tr
                key={t.name}
                className={
                  i < tools.length - 1 ? "border-b border-border/70" : undefined
                }
              >
                <td className="whitespace-nowrap px-5 py-4 align-top font-mono text-[0.82rem] font-medium text-primary">
                  {t.name}
                </td>
                <td className="px-5 py-4 align-top text-foreground/90">{t.does}</td>
                <td className="px-5 py-4 align-top text-muted-foreground">
                  {t.when}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
