import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
};

/** The H2 block that opens each section: eyebrow label, heading and intro paragraph. */
export function SectionHeader({ id, eyebrow, title, intro, dark = false, align = "left", className = "" }: Props) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow ${dark ? "text-amber" : "text-ink/70"}`}>{eyebrow}</p>
      <h2 id={id} className={`h2 mt-4 ${dark ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro && <div className={`lead mt-5 ${dark ? "text-white/75" : "text-body"}`}>{intro}</div>}
    </Reveal>
  );
}
