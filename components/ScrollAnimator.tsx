"use client";

import { useEffect } from "react";

interface ScrollAnimatorProps {
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Observes elements with `.animate-on-scroll` (including dynamically mounted
 * elements) and triggers their CSS keyframe animation on viewport entry.
 */
export function ScrollAnimator({
  once = true,
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
}: ScrollAnimatorProps) {
  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            if (once) intersectionObserver.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("animate");
          }
        });
      },
      { threshold, rootMargin }
    );

    const observeAll = () => {
      document
        .querySelectorAll(".animate-on-scroll:not(.animate)")
        .forEach((el) => intersectionObserver.observe(el));
    };

    observeAll();

    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [once, threshold, rootMargin]);

  return null;
}
