import { Check, X } from "lucide-react";

type Props = {
  dos?: string[];
  donts?: string[];
  sayThis?: string;
  notThis?: string;
};

/**
 * Two side-by-side cards: DO (green) and DON'T (oxblood).
 * Faithful to the reference "do / don't" picture, and folds in the guide's
 * own Say-this / Not-this prompt as the featured line of each card.
 */
export function DoDont({ dos, donts, sayThis, notThis }: Props) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {/* DO */}
      <div className="flex flex-col rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-white">
            <Check className="h-4 w-4" strokeWidth={3} />
          </span>
          <span className="font-display text-lg text-success">Do</span>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-6">
          {sayThis && (
            <figure className="rounded-md border border-success/25 bg-success-soft/60 p-4">
              <figcaption className="kicker mb-2 text-success">Say this</figcaption>
              <p className="font-serif text-[0.98rem] italic leading-relaxed text-foreground">
                “{sayThis}”
              </p>
            </figure>
          )}
          {dos && (
            <ul className="space-y-3">
              {dos.map((d) => (
                <li key={d} className="flex gap-3 text-[0.94rem] leading-snug">
                  <Check
                    className="mt-[3px] h-4 w-4 flex-none text-success"
                    strokeWidth={3}
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* DON'T */}
      <div className="flex flex-col rounded-lg border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger text-white">
            <X className="h-4 w-4" strokeWidth={3} />
          </span>
          <span className="font-display text-lg text-danger">Don’t</span>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-6">
          {notThis && (
            <figure className="rounded-md border border-danger/25 bg-danger-soft/60 p-4">
              <figcaption className="kicker mb-2 text-danger">Not this</figcaption>
              <p className="font-serif text-[0.98rem] italic leading-relaxed text-foreground">
                “{notThis}”
              </p>
            </figure>
          )}
          {donts && (
            <ul className="space-y-3">
              {donts.map((d) => (
                <li key={d} className="flex gap-3 text-[0.94rem] leading-snug">
                  <X
                    className="mt-[3px] h-4 w-4 flex-none text-danger"
                    strokeWidth={3}
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
