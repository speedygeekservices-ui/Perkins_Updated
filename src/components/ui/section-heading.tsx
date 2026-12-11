import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({ 
  title, 
  subtitle, 
  align = "center", 
  className,
  light = false
}: SectionHeadingProps) {
  return (
    <div className={cn(
      "mb-7 space-y-2 md:mb-12 md:space-y-3",
      align === "center" ? "text-center" : "text-left",
      className
    )}>
      {subtitle && (
        <span className={cn(
          "text-sm font-bold uppercase tracking-widest",
          light ? "text-gold" : "text-maroon"
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-3xl font-display font-bold md:text-4xl lg:text-5xl",
        light ? "text-white" : "text-gray-900"
      )}>
        {title}
      </h2>
      <div className={cn(
        "mt-3 h-1 w-16 rounded-full bg-gold md:mt-4 md:h-1.5 md:w-20",
        align === "center" ? "mx-auto" : ""
      )} />
    </div>
  );
}
