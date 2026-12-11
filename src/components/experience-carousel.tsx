import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

type Experience = {
  role: string;
  company: string;
  url?: string;
  period: string;
  type: string;
  text: string;
  tech: string[];
};

export function ExperienceCarousel({ entries }: { entries: Experience[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);

  useEffect(() => {
    if (!api || !playing || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 6000);
    return () => window.clearInterval(timer);
  }, [api, playing, hovered, focused, reducedMotion, selected]);

  return (
    <Carousel
      opts={{ loop: true, duration: reducedMotion ? 0 : 35 }}
      setApi={setApi}
      aria-label="Work experience"
      className="mt-10 min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="mb-8 flex items-center justify-between border-b border-border pb-5">
        <span className="font-mono text-xs text-muted-foreground" aria-live="off">
          <span className="text-signal">{String(selected + 1).padStart(2, "0")}</span>
          {" / "}{String(entries.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <Button variant="ghost" size="icon" onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              title={playing ? "Pause carousel" : "Play carousel"}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </Button>
          )}
          <CarouselPrevious className="static size-10 translate-y-0" title="Previous experience" />
          <CarouselNext className="static size-10 translate-y-0" title="Next experience" />
        </div>
      </div>
      <CarouselContent>
        {entries.map((entry, index) => (
          <CarouselItem key={entry.company} aria-label={`${index + 1} of ${entries.length}`} aria-hidden={selected !== index}>
            <article className="grid min-h-[560px] content-start gap-6 py-4 sm:min-h-[420px] md:min-h-[340px] md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <p className="text-foreground">{entry.period}</p>
                <p className="mt-2">{entry.type}</p>
                <p className="mt-8 font-display text-6xl text-signal/30" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-3xl md:text-4xl">{entry.role}</h3>
                <p className="mt-2 text-signal">
                  {entry.url ? <a href={entry.url} target="_blank" rel="noreferrer" tabIndex={selected === index ? 0 : -1} className="hover:underline">{entry.company} ↗</a> : entry.company}
                </p>
                <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{entry.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {entry.tech.map((tech) => <li key={tech} className="rounded-sm border border-border px-2 py-1 font-mono text-xs text-muted-foreground">{tech}</li>)}
                </ul>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-6 flex gap-2" aria-hidden="true">
        {entries.map((entry, index) => <div key={entry.company} className={`h-0.5 flex-1 transition-colors motion-reduce:transition-none ${selected === index ? "bg-signal" : "bg-border"}`} />)}
      </div>
    </Carousel>
  );
}