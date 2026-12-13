import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import coding from "@/assets/development-coding.jpg.asset.json";
import workspace from "@/assets/development-workspace.jpg.asset.json";
import collaboration from "@/assets/development-collaboration.jpg.asset.json";
import engineering from "@/assets/development-engineering.jpg.asset.json";
import infrastructure from "@/assets/development-infrastructure.jpg.asset.json";

const images = [
  { asset: coding, title: "Writing the code", alt: "Close-up of source code in a software editor" },
  { asset: workspace, title: "The developer’s workspace", alt: "Laptop displaying code at a bright development workspace" },
  { asset: collaboration, title: "Building together", alt: "Software developers collaborating around a table with laptops" },
  { asset: engineering, title: "Under the surface", alt: "Detailed circuit board with processors and electronic components" },
  { asset: infrastructure, title: "Built to scale", alt: "Server racks with network cables in a data center" },
];

export function DevelopmentGallery() {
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
    const stop = () => setPlaying(false);
    update();
    api.on("select", update);
    api.on("reInit", update);
    api.on("pointerDown", stop);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
      api.off("pointerDown", stop);
    };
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
      id="development-gallery"
      aria-label="Software development photographs"
      className="mt-16 min-w-0"
      opts={{ loop: true, dragThreshold: 5, duration: reducedMotion ? 0 : 35 }}
      setApi={setApi}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") setPlaying(false); }}
    >
      <CarouselContent className="touch-pan-y select-none">
        {images.map((image, index) => (
          <CarouselItem key={image.title} aria-label={`${index + 1} of 5`} aria-hidden={selected !== index}>
            <figure>
              <img src={image.asset.url} alt={image.alt} width={1600} height={900}
                loading="lazy" draggable={false}
                className="aspect-[4/3] w-full rounded-sm bg-muted object-cover md:aspect-[16/7]" />
              <figcaption className="mt-5 flex min-h-11 items-center gap-3 pr-36 sm:pr-40">
                <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm text-muted-foreground sm:text-base">{image.title}</span>
              </figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute right-0 top-[calc(100%-7rem)] flex gap-1 sm:gap-2">
        {!reducedMotion && (
          <Button variant="ghost" size="icon" className="size-11" onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause image slideshow" : "Play image slideshow"}
            title={playing ? "Pause image slideshow" : "Play image slideshow"}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
        )}
        <CarouselPrevious className="static size-11 translate-y-0" aria-label="Previous photograph" title="Previous photograph"
          onClick={() => { setPlaying(false); api?.scrollPrev(); }} />
        <CarouselNext className="static size-11 translate-y-0" aria-label="Next photograph" title="Next photograph"
          onClick={() => { setPlaying(false); api?.scrollNext(); }} />
      </div>
      <div className="mt-4 flex justify-center gap-1" role="group" aria-label="Choose photograph">
        {images.map((image, index) => (
          <Button key={image.title} variant="ghost" size="icon" className="size-11 rounded-full"
            aria-label={`Show photograph ${index + 1}: ${image.title}`} title={image.title}
            aria-current={selected === index ? "true" : undefined}
            onClick={() => { setPlaying(false); api?.scrollTo(index); }}>
            <span aria-hidden="true" className={`h-3 rounded-full transition-colors motion-reduce:transition-none ${selected === index ? "w-7 bg-signal" : "w-3 border border-muted-foreground bg-muted"}`} />
          </Button>
        ))}
      </div>
    </Carousel>
  );
}