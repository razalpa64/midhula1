import { createElement, useEffect, useRef, type JSX, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type Tag = keyof JSX.IntrinsicElements;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
  start?: string;
}

/** Fades and lifts an element in once it enters the viewport. */
export function Reveal({ children, className = "", delay = 0, y = 48, as = "div", start = "top 88%" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, delay, ease: "expo.out", scrollTrigger: { trigger: el, start, once: true } }
      );
    }, el);
    return () => ctx.revert();
  }, [delay, y, start]);

  return createElement(as, { ref, className }, children);
}

interface SplitWordsProps {
  text: string;
  className?: string;
  as?: Tag;
  delay?: number;
}

/** Word-by-word mask reveal for editorial headlines. */
export function SplitWords({ text, className = "", as = "h2", delay = 0 }: SplitWordsProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".sw > span"),
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.05,
          delay,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className },
    words.map((w, i) =>
      createElement(
        "span",
        { key: `${w}-${i}`, className: "sw inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]" },
        createElement("span", { className: "inline-block will-change-transform" }, `${w}\u00A0`)
      )
    )
  );
}

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

/** Counts up on enter. Writes straight to the DOM node. */
export function Counter({ value, decimals = 0, suffix = "", className = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      el.textContent = value.toFixed(decimals) + suffix;
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = obj.v.toFixed(decimals) + suffix;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {reducedMotion() ? value.toFixed(decimals) + suffix : "0" + suffix}
    </span>
  );
}
