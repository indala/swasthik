---
name: animation-on-scroll
description: Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes. Use when asked for scroll-reveal, animate-on-scroll, or sequencing element animations when they enter the viewport.
---

# Animation On Scroll Skill (Next.js App Router + Tailwind v4)

## Workflow
1. Confirm animation style, timing, and whether animations should run once or repeat.
2. Add the `@keyframes` and `.animate-on-scroll` rules to `app/globals.css` (with `prefers-reduced-motion` support).
3. Mount a lightweight `'use client'` observer component/hook in the layout or page so elements animate cleanly on scroll without SSR mismatches.

## Usage Checklist
- Define `@keyframes animationIn` and `.animate-on-scroll` in `app/globals.css`.
- Include `@media (prefers-reduced-motion: reduce)` so users who prefer reduced motion see content immediately.
- Add `animate-on-scroll` and the Tailwind arbitrary animation class (e.g. `[animation:animationIn_0.7s_ease-out_0.1s_both]`) to target elements.
- For staggered grids (like product cards), increment the delay (`0.1s`, `0.2s`, `0.3s`, etc.).

## 1. CSS Keyframes (`app/globals.css`)
```css
@keyframes animationIn {
  0% {
    opacity: 0;
    transform: translateY(24px);
    filter: blur(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0px);
  }
}

.animate-on-scroll {
  animation-play-state: paused !important;
}

.animate-on-scroll.animate {
  animation-play-state: running !important;
}

@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
  }
}
```

## 2. Client Observer Component (`components/ScrollAnimator.tsx`)
```tsx
"use client";

import { useEffect } from "react";

interface ScrollAnimatorProps {
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
}

export function ScrollAnimator({
  once = true,
  threshold = 0.15,
  rootMargin = "0px 0px -8% 0px",
}: ScrollAnimatorProps) {
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("animate");
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return null;
}
```

## 3. Tailwind Usage Example
```tsx
<div className="animate-on-scroll [animation:animationIn_0.7s_ease-out_0.1s_both]">
  ...
</div>
```

## Customization Knobs
- **Trigger:** adjust `threshold` and `rootMargin` for earlier/later reveals.
- **Repeat:** set `once={false}` to replay when re-entering the viewport.
- **Motion:** tweak `translateY` and `blur` in `@keyframes animationIn`.
- **Timing:** change duration and delay in the Tailwind `[animation:...]` utility.

## Common Pitfalls
- Forgetting to mount `<ScrollAnimator />` on client-navigated pages or layouts.
- Mismatching the keyframe name (`animationIn`) with the Tailwind `[animation:...]` utility.
- Animating above-the-fold hero elements with scroll triggers when they should appear immediately.
