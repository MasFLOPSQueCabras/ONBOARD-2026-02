import type { ReactNode } from "react";

interface SlidePointItem {
  tag: string;
  title: ReactNode;
  body: ReactNode;
  accent?: "yellow" | "cyan" | "pink";
}

interface SlidePointsProps {
  items: readonly SlidePointItem[];
  takeaway?: {
    label: string;
    text: ReactNode;
    accent?: "yellow" | "cyan";
  };
  columns?: 2 | 3;
}

const ACCENT_STYLES = {
  yellow: {
    border: "border-mfqc-yellow",
    tag: "text-mfqc-yellow",
  },
  cyan: {
    border: "border-mfqc-cyan",
    tag: "text-mfqc-cyan",
  },
  pink: {
    border: "border-mfqc-pink",
    tag: "text-mfqc-pink",
  },
} as const;

const DEFAULT_ACCENTS = ["yellow", "cyan", "pink"] as const;

export function SlidePoints({ items, takeaway, columns }: SlidePointsProps) {
  const cols = columns ?? (items.length >= 3 ? 3 : 2);
  const gridCols = cols === 3 ? "@min-[768px]/deck:grid-cols-3" : "@min-[768px]/deck:grid-cols-2";
  const takeawayAccent = takeaway?.accent === "cyan" ? ACCENT_STYLES.cyan : ACCENT_STYLES.yellow;

  return (
    <div className="flex w-full max-w-[1380px] flex-col gap-2.5 @min-[768px]/deck:gap-6">
      <div className={`grid grid-cols-1 gap-2.5 @min-[768px]/deck:gap-6 ${gridCols}`}>
        {items.map((item, index) => {
          const accentKey = item.accent ?? DEFAULT_ACCENTS[index % DEFAULT_ACCENTS.length]!;
          const style = ACCENT_STYLES[accentKey];
          return (
            <article
              key={item.tag}
              className={`min-w-0 border-t-4 bg-white/[0.03] p-3 @min-[768px]/deck:p-6 ${style.border}`}
            >
              <span
                className={`block font-mono text-[10px] font-bold tracking-[0.12em] uppercase @min-[768px]/deck:text-[14px] ${style.tag}`}
              >
                {item.tag}
              </span>
              <h3 className="mt-1! font-sans! text-[15px]! leading-[1.2]! font-bold text-white @min-[768px]/deck:mt-2.5! @min-[768px]/deck:text-[28px]! @min-[768px]/deck:leading-[1.15]!">
                {item.title}
              </h3>
              <p className="mt-1.5! font-sans text-[12px]! leading-[1.4]! text-mfqc-gray @min-[768px]/deck:mt-3! @min-[768px]/deck:text-[20px]! @min-[768px]/deck:leading-[1.45]!">
                {item.body}
              </p>
            </article>
          );
        })}
      </div>

      {takeaway && (
        <div
          className={`border-l-4 bg-white/[0.03] px-3.5 py-2.5 @min-[768px]/deck:border-l-[6px] @min-[768px]/deck:px-6 @min-[768px]/deck:py-4 ${takeawayAccent.border}`}
        >
          <p className="font-sans text-[12px]! leading-[1.4]! text-white/95 @min-[768px]/deck:text-[21px]! @min-[768px]/deck:leading-[1.45]!">
            <strong
              className={`font-mono text-[10.5px] font-bold tracking-[0.1em] uppercase @min-[768px]/deck:text-[15px] ${takeawayAccent.tag}`}
            >
              {takeaway.label} //{" "}
            </strong>
            {takeaway.text}
          </p>
        </div>
      )}
    </div>
  );
}
