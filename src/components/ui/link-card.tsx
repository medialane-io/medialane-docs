import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type LinkCardProps = {
  href: string;
  title: string;
  description: string;
  icon?: React.ElementType;
  eyebrow?: string;
  external?: boolean;
  className?: string;
  compact?: boolean;
  showArrow?: boolean;
};

export function LinkCard({
  href,
  title,
  description,
  icon: Icon,
  eyebrow,
  external = false,
  className,
  compact = false,
  showArrow = false,
}: LinkCardProps) {
  const content = (
    <div className={cn("surface h-full", compact ? "p-4" : "p-5", className)}>
      <div className="flex items-start gap-4">
        {Icon && (
          <div className={cn("icon-tile", compact ? "h-9 w-9" : "h-10 w-10")}>
            <Icon className={compact ? "h-4 w-4" : "h-5 w-5"} />
          </div>
        )}
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold">{title}</p>
              {eyebrow && <p className="text-base font-mono text-foreground mt-1">{eyebrow}</p>}
            </div>
            {external && <ExternalLink className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
            {showArrow && <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />}
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href}>{content}</Link>
  );
}

