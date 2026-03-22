import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", align === "center" ? "mx-auto max-w-3xl text-center" : "")}>
      <p className="eyebrow">{eyebrow}</p>
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        {description ? (
          <p className="max-w-3xl text-base leading-8 text-stone-300 sm:text-lg">{description}</p>
        ) : null}
      </div>
    </div>
  );
}

