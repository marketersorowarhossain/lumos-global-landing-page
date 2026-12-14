"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-hidden"?: boolean;
};

/** Fades content in as it scrolls into view. Does nothing when the visitor prefers reduced motion (see globals.css). */
export function Reveal({ children, as: Tag = "div", delay = 0, className, style, id, "aria-hidden": ariaHidden }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mergedStyle = delay ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties) : style;

  return (
    <Tag ref={ref} id={id} aria-hidden={ariaHidden} data-reveal="" className={className} style={mergedStyle}>
      {children}
    </Tag>
  );
}
