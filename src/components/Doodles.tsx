import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Self-drawing SVG marker circle around hero / statement emphasis words
 * Signature Two26 Studio stroke choreography.
 */
export function DrawCircle({
  className = "",
  color = "#0e8c88",
  delay = 0.55,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.05,
      delay,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: path,
        start: "top 90%",
        once: true,
      },
    });
  }, [delay]);

  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        ref={pathRef}
        d="M28 58C22 24 88 10 148 13C212 16 250 38 242 66C233 96 164 102 96 97C36 93 8 74 21 44C28 28 54 19 78 16"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Self-drawing organic underline swoosh
 */
export function DrawUnderline({
  className = "",
  color = "#0e8c88",
}: {
  className?: string;
  color?: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 0.9,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: path,
        start: "top 88%",
        once: true,
      },
    });
  }, []);

  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <path
        ref={pathRef}
        d="M4 20C68 8 156 5 316 14"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Playful hand-drawn swimming fish doodle that sketches itself in the Hero
 */
export function FishDoodle({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement>("path, circle");
    paths.forEach((p, idx) => {
      const len = p.getTotalLength ? p.getTotalLength() : 40;
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: 1.1,
        delay: 0.4 + idx * 0.14,
        ease: "power2.out",
      });
    });
    gsap.to(svg, {
      y: -8,
      rotation: 3,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 180 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* Body */}
      <path
        d="M16 52C38 22 86 18 118 48C86 78 38 78 16 52Z"
        stroke="#0e8c88"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tail fan */}
      <path
        d="M118 48L158 24C149 42 150 56 162 74L118 48Z"
        stroke="#0e8c88"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top fin */}
      <path
        d="M58 29C68 10 92 10 104 33"
        stroke="#17120f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Eye */}
      <circle cx="42" cy="48" r="4" stroke="#17120f" strokeWidth="3" />
      {/* Little bubbles */}
      <circle cx="10" cy="36" r="3" stroke="#0e8c88" strokeWidth="2.5" />
      <circle cx="18" cy="20" r="2.2" stroke="#17120f" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Playful curved hand-drawn arrow pointing to CTA
 */
export function ArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M6 10C26 8 44 18 62 42"
        stroke="#0e8c88"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M50 41L64 44L63 29"
        stroke="#0e8c88"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
