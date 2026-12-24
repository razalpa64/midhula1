import {
  createElement,
  useEffect,
  useRef,
  type ReactNode,
  type JSX,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  clip?: boolean;
  stagger?: boolean;
  start?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Scroll-triggered reveal. Wraps children in a single animated element,
 * or staggers direct children when `stagger` is true. Zero layout thrash.
 */
export function Reveal({
  children,
  className = "",
  y = 44,
  delay = 0,
  duration = 0.95,
  clip = false,
  stagger = false,
  start = "top 86%",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets: gsap.TweenTarget = stagger
        ? Array.from(el.children)
        : el;
      gsap.set(targets, { willChange: "transform, opacity" });
      gsap.fromTo(
        targets,
        { y, opacity: 0, ...(clip ? { clipPath: "inset(0 0 100% 0)" } : {}) },
        {
          y: 0,
          opacity: 1,
          ...(clip ? { clipPath: "inset(0 0 0% 0)" } : {}),
          duration,
          delay,
          ease: "power3.out",
          stagger: stagger ? 0.09 : 0,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [y, delay, duration, clip, stagger, start]);

  return createElement(as, { ref, className }, children);
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  start?: string;
  end?: string;
}

/** Vertical parallax driven by scroll progress (scrubbed). */
export function Parallax({
  children,
  className = "",
  speed = 0.15,
  start = "top bottom",
  end = "bottom top",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -speed * 100,
        ease: "none",
        scrollTrigger: { trigger: el, start, end, scrub: true },
      });
    }, ref);

    return () => ctx.revert();
  }, [speed, start, end]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * Word-by-word mask reveal for big editorial headlines.
 */
export function SplitReveal({
  text,
  className = "",
  delay = 0,
  as = "h2",
}: SplitRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>(".sr-word > span");
      gsap.fromTo(
        words,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.045,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className },
    words.map((w, i) => (
      <span
        key={`${w}-${i}`}
        className="sr-word inline-block overflow-hidden align-bottom"
        style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
      >
        <span className="inline-block will-change-transform">{w}&nbsp;</span>
      </span>
    ))
  );
}

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

/** Counts up when scrolled into view. Writes directly to the DOM node. */
export function Counter({
  value,
  decimals = 0,
  suffix = "",
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = value.toFixed(decimals) + suffix;
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = obj.v.toFixed(decimals) + suffix;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, decimals, suffix]);

  return <span ref={ref} className={className}>0{suffix}</span>;
}
