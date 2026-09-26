import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type SectionProps = {
  align?: "left" | "center";
  className?: string;
  children: ReactNode;
};

export function Section({ children, align = "left", className }: SectionProps) {
  return (
    <section
      className={cn(align === "center" && "mx-auto text-center", className)}
    >
      {/* {eyebrow ? (
        <div className="flex gap-4 items-center">
          <span className="w-5 h-10 bg-secondary rounded-sm"></span>
          <p className="font-semibold tracking-wider text-secondary">
            {eyebrow}
          </p>
        </div>
      ) : null} */}
      {/* {title ? (
        <h2 className="mt-3 text-3xl font-semibold tracking-[0.04px] leading-8 text-primary md:text-4xl md:leading-12">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="mt-3 text-base text-[#202C46]/70">{description}</p>
      ) : null} */}
      {children}
    </section>
  );
}

Section.Eyebrow = function SectionEyebrow({ eyebrow }: { eyebrow: string }) {
  return (
    <div className="flex gap-4 items-center">
      <span className="w-5 h-10 bg-secondary rounded-sm"></span>
      <p className="font-semibold tracking-wider text-secondary">{eyebrow}</p>
    </div>
  );
};

Section.Description = function SectionDescription({
  description,
}: {
  description: string;
}) {
  return <p className="mt-3 text-base text-[#202C46]/70">{description}</p>;
};

Section.Header = function SectionHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex justify-between items-center w-full gap-3 md:gap-4 mb-10 md:mb-15",
        className,
      )}
    >
      {children}
    </div>
  );
};

Section.Title = function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mt-3 text-3xl font-semibold tracking-[0.04px] leading-8 text-primary md:text-4xl md:leading-12">
      {title}
    </h2>
  );
};
