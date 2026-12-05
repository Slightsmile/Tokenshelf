import Link from "next/link";
import { cn } from "../../lib/utils";
import Icon from "./Icon";

const variants = {
  primary: "text-primary hover:text-primary/80",
  quiet: "text-muted-foreground hover:text-foreground",
  inherit: "text-foreground hover:text-primary",
};

export default function ArrowLink({ href, children, variant = "primary", external = false, className, ariaLabel }: { href: string; children: React.ReactNode; variant?: keyof typeof variants; external?: boolean; className?: string; ariaLabel?: string }) {
  const classes = cn(
    "group/link inline-flex items-center gap-1.5 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variants[variant],
    className
  );
  const icon = <Icon name={external ? "external" : "arrow"} className="h-4 w-4 transition-transform duration-200 ease-out motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5" />;
  const content = <>{children}{icon}</>;

  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>{content}</a>;
  }
  return <Link href={href} className={classes} aria-label={ariaLabel}>{content}</Link>;
}
