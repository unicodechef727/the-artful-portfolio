import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import nebula from "@/assets/portfolio-nebula.jpg.asset.json";

/** Stable star positions keep server rendering and hydration identical. */
export function SpaceBackground({ playing }: { playing: boolean }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !playing || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        scene.style.setProperty("--space-x", `${(event.clientX / window.innerWidth - 0.5) * 18}px`);
        scene.style.setProperty("--space-y", `${(event.clientY / window.innerHeight - 0.5) * 18}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <div ref={sceneRef} className="space-background" data-testid="space-background" data-playing={playing} aria-hidden="true">
      <div className="space-nebula-drift">
        <img src={nebula.url} alt="" width={1792} height={1008} fetchPriority="high" className="space-nebula" />
      </div>
      <div className="space-veil" />
      {["far", "near"].map((depth, layer) => (
        <div key={depth} className={`space-stars space-stars-${depth}`}>
          {Array.from({ length: layer === 0 ? 64 : 24 }, (_, index) => (
            <span key={index} className="space-star" style={{
              left: `${(index * 37.17 + layer * 13.3) % 100}%`,
              top: `${(index * 53.71 + layer * 29.1) % 100}%`,
              "--star-size": `${layer === 0 ? 1 + index % 2 : 2 + index % 3}px`,
              "--star-delay": `${-(index % 13)}s`,
              "--star-duration": `${4 + index % 7}s`,
            } as CSSProperties} />
          ))}
        </div>
      ))}
    </div>
  );
}