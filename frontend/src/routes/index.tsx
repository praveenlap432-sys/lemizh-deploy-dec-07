import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { HeroSlider } from "@/components/hero-slider";
import { ProductCard } from "@/components/product-card";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { bannersQuery, productsQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Le Amizh — Perfumes, Makeup & Personal Care" },
      { name: "description", content: "Discover Le Amizh perfumes, makeup, skincare and body care." },
      { property: "og:title", content: "Le Amizh — Perfumes, Makeup & Personal Care" },
      { property: "og:description", content: "Discover Le Amizh perfumes, makeup, skincare and body care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(bannersQuery()),
      context.queryClient.ensureQueryData(productsQuery()),
    ]);
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Index,
});

function Index() {
  const { data: banners } = useSuspenseQuery(bannersQuery());
  const { data: products } = useSuspenseQuery(productsQuery());
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <>
      <HeroSlider banners={banners} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Link
              key={category}
              to="/shop"
              search={{ category }}
              className="border px-6 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {category}
            </Link>
          ))}
        </div>
        <h2 className="mt-14 text-center text-4xl">Our products</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg" className="px-10 uppercase tracking-widest">
            <Link to="/shop">View all</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
