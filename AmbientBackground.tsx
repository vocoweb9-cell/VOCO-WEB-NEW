import { useEffect, useState } from "react";

/**
 * Cinematic ambient layer:
 * - Soft animated mesh gradients
 * - Large floating blurred orbs
 * - Subtle moving grid
 * - Noise overlay
 * - Mouse parallax (desktop)
 *
 * Fixed, behind all content (z = 0), pointer-events: none.
 */
export function AmbientBackground() {
  const [p, setP] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setP({ x, y });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.12_0.02_280),transparent_60%)]" />

      {/* Floating orbs with mouse parallax */}
      <div
        className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-brand-blue/25 blur-[140px] animate-float-orb"
        style={{ transform: `translate3d(${p.x}px, ${p.y}px, 0)` }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-brand-pink/20 blur-[160px] animate-float-orb"
        style={{ transform: `translate3d(${-p.x}px, ${-p.y}px, 0)`, animationDelay: "3s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full bg-brand-purple/20 blur-[150px] animate-float-orb"
        style={{ transform: `translate3d(${p.x * 0.6}px, ${-p.y * 0.6}px, 0)`, animationDelay: "6s" }}
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.06] mix-blend-overlay" />
    </div>
  );
}
