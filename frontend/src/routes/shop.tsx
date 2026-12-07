import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { productsQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => {
    const c = s["category"];
    return typeof c === "string" && c.length > 0 ? { category: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Shop — Le Amizh" },
      { name: "description", content: "Shop all Le Amizh perfumes, makeup, skincare and body care." },
      { property: "og:title", content: "Shop — Le Amizh" },
      { property: "og:description", content: "Shop all Le Amizh perfumes, makeup, skincare and body care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(productsQuery());
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Shop,
});

function Shop() {
  const { data: products } = useSuspenseQuery(productsQuery());
  const { category } = Route.useSearch();
  const categories = [...new Set(products.map((p) => p.category))];
  const shown = category ? products.filter((p) => p.category === category) : products;
  const chip = (active: boolean) =>
    `border px-5 py-2 text-xs uppercase tracking-[0.2em] ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-center text-5xl">Shop</h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className={chip(!category)}>
          All
        </Link>
        {categories.map((c) => (
          <Link key={c} to="/shop" search={{ category: c }} className={chip(category === c)}>
            {c}
          </Link>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">No products here yet.</p>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {shown.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
