"use client";

import { useReveal } from "@/hooks/useReveal";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: 1 | 2 | 3;
  as?: "div" | "section" | "article" | "header" | "blockquote";
  id?: string;
};

export function Reveal({ children, className = "", delay, as: Tag = "div", id }: RevealProps) {
  const { ref, className: revealClass } = useReveal<HTMLElement>();
  const delayClass = delay ? ` reveal--delay-${delay}` : "";

  return (
    <Tag ref={ref as never} id={id} className={`${revealClass}${delayClass} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
