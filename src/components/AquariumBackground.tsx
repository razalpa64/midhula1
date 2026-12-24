import { useMemo } from "react";

/**
 * Persistent immersive "aquarium" backdrop: layered depth gradient,
 * slow caustic light rays, a rising bubble field, and a couple of
 * drifting fish silhouettes. Pure transform/opacity animations (GPU).
 */
export function AquariumBackground() {
  const bubbles = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => {
      const size = 6 + Math.random() * 26;
      return {
        id: i,
        left: Math.random() * 100,
        size,
        duration: 14 + Math.random() * 16,
        delay: Math.random() * -28,
        opacity: 0.18 + Math.random() * 0.5,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
      style={{
        background:
          "radial-gradient(125% 90% at 50% -10%, #0b3340 0%, #07232e 38%, #04141b 78%, #021016 100%)",
      }}
    >
      {/* Caustic light rays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 200deg at 70% -20%, rgba(43,232,218,0.16), rgba(43,232,218,0) 22%, rgba(125,242,232,0.10) 38%, rgba(43,232,218,0) 60%, rgba(43,232,218,0.12) 78%, rgba(43,232,218,0) 100%)",
          filter: "blur(40px)",
          animation: "raySway 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 18% 12%, rgba(125,242,232,0.10), rgba(125,242,232,0) 60%)",
          filter: "blur(30px)",
        }}
      />

      {/* Drifting fish silhouettes */}
      <svg
        className="absolute opacity-[0.07]"
        style={{ top: "22%", left: 0, width: "120px", animation: "fishDrift 46s linear infinite" }}
        viewBox="0 0 180 100"
        fill="none"
      >
        <path d="M16 52C38 22 86 18 118 48C86 78 38 78 16 52Z" fill="#7df2e8" />
        <path d="M118 48L158 24C149 42 150 56 162 74L118 48Z" fill="#7df2e8" />
        <circle cx="42" cy="48" r="4" fill="#04141b" />
      </svg>
      <svg
        className="absolute opacity-[0.05]"
        style={{ top: "64%", left: 0, width: "90px", animation: "fishDrift 64s linear infinite", animationDelay: "-20s" }}
        viewBox="0 0 180 100"
        fill="none"
      >
        <path d="M16 52C38 22 86 18 118 48C86 78 38 78 16 52Z" fill="#2be8da" />
        <path d="M118 48L158 24C149 42 150 56 162 74L118 48Z" fill="#2be8da" />
      </svg>

      {/* Bubbles */}
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 30%, rgba(2,16,22,0) 40%, rgba(2,16,22,0.55) 100%)",
        }}
      />
    </div>
  );
}
