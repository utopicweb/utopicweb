import type { ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"a"> & { tone?: "primary" | "outline" | "light" };

// Temporary link styling until the original ArrowFillButton is available.
export function ActionLink({ tone = "primary", className, children, ...props }: Props) {
  return (
    <a className={cn("action-link", `action-${tone}`, className)} {...props}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
