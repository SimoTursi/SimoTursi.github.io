"use client";

import { useEffect } from "react";

/** Marks every [data-reveal] element once it enters the viewport. Mount once per page. */
export function RevealObserver() {
  useEffect(() => {
    const pending = new Set(document.querySelectorAll("[data-reveal]"));
    const reveal = (element: Element) => {
      element.classList.add("is-visible");
      pending.delete(element);
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.forEach((entry) => reveal(entry.target));
        // A fast scroll can jump over an element without reporting it: show everything already passed.
        if (visible.length > 0) {
          pending.forEach((element) => {
            if (element.getBoundingClientRect().bottom < window.innerHeight) reveal(element);
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
