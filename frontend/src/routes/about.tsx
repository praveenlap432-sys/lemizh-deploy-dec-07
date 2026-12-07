import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Le Amizh" },
      { name: "description", content: "The story behind Le Amizh personal care." },
      { property: "og:title", content: "About — Le Amizh" },
      { property: "og:description", content: "The story behind Le Amizh personal care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">About us</p>
      <h1 className="mt-4 text-5xl">Le Amizh</h1>
      <p className="mt-8 leading-relaxed text-muted-foreground">
        Le Amizh is a personal care brand from Tamilnadu, India. We make perfumes, makeup, skincare and body care
        for people who like their everyday routine to feel a little more special.
      </p>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Every product is chosen with care, shown honestly with real photos and demo videos, and delivered to your door.
      </p>
      <Button asChild size="lg" className="mt-10 px-10 uppercase tracking-widest">
        <Link to="/shop">Shop the collection</Link>
      </Button>
    </section>
  );
}
