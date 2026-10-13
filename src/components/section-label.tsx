import type { ReactNode } from "react";

export interface SectionLabelProps {
  children: ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className="px-1 pb-1.5 font-semibold text-faint-foreground text-xxs uppercase tracking-widest">
      {children}
    </div>
  );
}
