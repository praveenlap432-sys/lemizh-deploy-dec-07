import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { RouteError, RouteNotFound } from "@/components/route-states";
import { productsQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Le Amizh" },
      { name: "description", content: "Photos and demo videos of Le Amizh products." },
      { property: "og:title", content: "Gallery — Le Amizh" },
      { property: "og:description", content: "Photos and demo videos of Le Amizh products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(productsQuery());
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Gallery,
});

function Gallery() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const photos = products.flatMap((p) => p.images.map((src) => ({ src, slug: p.slug, name: p.name })));
  const videos = products.filter((p) => p.video_url);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-center text-5xl">Gallery</h1>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((photo) => (
          <Link key={photo.src} to="/product/$slug" params={{ slug: photo.slug }} className="aspect-4/5 overflow-hidden bg-muted">
            <img src={photo.src} alt={photo.name} loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
          </Link>
        ))}
      </div>
      {videos.length > 0 && (
        <>
          <h2 className="mt-16 text-center text-4xl">Demo videos</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {videos.map((p) => (
              <div key={p.id}>
                <video controls preload="none" {...(p.images[0] ? { poster: p.images[0] } : {})} className="aspect-4/5 w-full bg-muted object-cover">
                  <source src={p.video_url ?? ""} />
                </video>
                <p className="mt-2 text-lg">{p.name}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
