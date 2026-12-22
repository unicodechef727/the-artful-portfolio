import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpaceBackground } from "@/components/space-background";

/** Lightweight layered clouds: no canvas or pointer interception over the portfolio. */
export function SkyClouds() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <SpaceBackground playing={playing} />
      <div className="sky-cloud-scene" data-testid="sky-clouds" data-playing={playing} aria-hidden="true">
        {["far", "middle", "near"].map((depth) => (
          <div key={depth} className={`sky-cloud-layer sky-cloud-${depth}`}>
            <div className="sky-cloud-track">
              {[0, 1].map((copy) => (
                <div className="sky-cloud-group" key={copy}>
                  {[0, 1, 2, 3].map((cloud) => (
                    <span className="sky-cloud" key={cloud}><i /><i /><i /></span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="sky-cloud-control" onClick={() => setPlaying((value) => !value)}>
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        {playing ? "Pause background" : "Play background"}
      </Button>
    </>
  );
}