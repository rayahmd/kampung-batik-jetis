import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  lede?: string;
  className?: string;
}

export const SectionHeading = ({
  kicker,
  title,
  lede,
  className,
}: SectionHeadingProps) => (
  <div className={cn("max-w-2xl mx-auto text-center mb-12", className)}>
    {kicker && (
      <span className="inline-block text-sm font-semibold tracking-widest uppercase text-terracotta-600 mb-3">
        {kicker}
      </span>
    )}
    <h2 className="text-[2rem] md:text-[2.5rem] leading-[1.15] text-balance">{title}</h2>
    {lede && (
      <p className="mt-4 text-stone-600 text-lg leading-relaxed text-balance">
        {lede}
      </p>
    )}
  </div>
);