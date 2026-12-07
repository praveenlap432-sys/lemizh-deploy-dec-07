import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Banner } from "@/lib/store-queries";

export function HeroSlider({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = banners.length;

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(id);
  }, [playing, count]);

  if (count === 0) return null;
  const go = (next: number) => {
    setPlaying(false);
    setIndex((next + count) % count);
  };

  return (
    <section aria-label="Featured" className="relative isolate h-[70vh] min-h-[420px] overflow-hidden bg-muted">
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {banner.image_url && (
            <img
              src={banner.image_url}
              alt=""
              fetchPriority={i === 0 ? "high" : "low"}
              width={1792}
              height={1008}
              className="absolute inset-0 -z-10 size-full object-cover"
            />
          )}
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/85 via-background/40 to-transparent" />
          <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Le Amizh</p>
            <h2 className="mt-4 max-w-xl text-5xl leading-[1.05] md:text-7xl">{banner.title}</h2>
            <p className="mt-4 max-w-md text-base text-muted-foreground">{banner.subtitle}</p>
            <div className="mt-8">
              <Button asChild size="lg" className="px-8 uppercase tracking-widest" tabIndex={i === index ? 0 : -1}>
                <Link to="/shop">{banner.cta_label}</Link>
              </Button>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-5 mx-auto flex max-w-6xl items-center gap-3 px-4">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="border bg-background/80 p-2">
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="border bg-background/80 p-2">
          <ChevronRight className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slides" : "Play slides"}
          className="border bg-background/80 p-2"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        <div className="ml-2 flex gap-2">
          {banners.map((banner, i) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-1 w-8 ${i === index ? "bg-foreground" : "bg-foreground/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
