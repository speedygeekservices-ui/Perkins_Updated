import { useEffect } from "react";
import { useLocation } from "wouter";

/** Progressive enhancement: content stays visible without JavaScript or motion. */
export function SubtleMotion() {
  const [location] = useLocation();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !window.IntersectionObserver) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        const animation = entry.target.animate(
          [{ opacity: 0.7, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: 0.15 });
    const frame = requestAnimationFrame(() => {
      document.querySelectorAll("main section h2, main .shadcn-card").forEach((element) => {
        // Keep the first screen and its largest content paint immediate.
        if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
      });
    });
    const cancelMotion = () => { if (preference.matches) animations.forEach(a => a.cancel()); };
    preference.addEventListener("change", cancelMotion);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      animations.forEach(a => a.cancel());
      preference.removeEventListener("change", cancelMotion);
    };
  }, [location]);
  return null;
}
