import { SlideHeader } from "./SlideHeader";
import type { HTMLAttributes, ReactNode } from "react";

export interface SlideSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
  brand: string;
  meta: string;
  title?: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
}

export function SlideSection({
  brand,
  meta,
  title,
  lead,
  children,
  bodyClassName = "",
  ...sectionProps
}: SlideSectionProps) {
  return (
    <section {...sectionProps}>
      <div className="box-border flex h-full w-full flex-col justify-between p-5 pb-24 @min-[768px]/deck:px-20 @min-[768px]/deck:pt-12 @min-[768px]/deck:pb-14">
        <SlideHeader brand={brand} meta={meta} />

        <div
          className={`flex flex-1 flex-col justify-center gap-3.5 @min-[768px]/deck:gap-9 ${bodyClassName}`}
        >
          {(title || lead) && (
            <div>
              {title && (
                <h2 className="inky-title font-sans text-[26px]! leading-[1.12]! font-bold tracking-[-0.025em] text-white @min-[768px]/deck:text-[64px]! @min-[768px]/deck:leading-[1.06]!">
                  {title}
                </h2>
              )}
              {lead && (
                <p className="inky-lead mt-2! max-w-[1300px] font-sans text-[13.5px]! leading-[1.42]! text-mfqc-gray @min-[768px]/deck:mt-4! @min-[768px]/deck:text-[24px]! @min-[768px]/deck:leading-[1.48]!">
                  {lead}
                </p>
              )}
            </div>
          )}

          <div className="inky-content w-full">{children}</div>
        </div>
      </div>
    </section>
  );
}
