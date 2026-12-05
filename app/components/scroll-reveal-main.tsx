"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollRevealMain({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!main.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(":focus-within, :target")) {
          target.setAttribute("data-scroll-reveal", "shown");
        }
      }
    }, { rootMargin: "0px 0px 12px" });

    for (const target of main.current.querySelectorAll('[data-scroll-reveal=""]')) {
      // Keep content that is already in view steady during hydration.
      if (target.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(target);
      }
    }

    return () => observer.disconnect();
  }, []);

  return <main id="main" ref={main}>{children}</main>;
}
