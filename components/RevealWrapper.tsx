"use client";

import { useEffect, useRef, ReactNode, ElementType } from "react";

interface RevealWrapperProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  style?: React.CSSProperties;
  lineReveal?: boolean;
}

export default function RevealWrapper({
  children,
  className = "",
  as: Tag = "div",
  style,
  lineReveal = false,
}: RevealWrapperProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-visible", "");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${lineReveal ? "reveal-line" : "reveal"} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
