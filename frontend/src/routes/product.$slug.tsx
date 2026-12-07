import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { RouteError, RouteNotFound } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { productQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ context, params }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!product) throw notFound();
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Le Amizh` : "Product — Le Amizh";
    const description = loaderData?.description ?? "Le Amizh personal care.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(slug));
  const { add } = useCart();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return <RouteNotFound />;
  const images = product.images.slice(0, 3);
  const main = images[active] ?? images[0];
  const soldOut = product.stock === 0;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-4/5 overflow-hidden bg-muted">
            {main && (
              <img src={main} alt={product.name} fetchPriority="high" width={960} height={1200} className="size-full object-cover" />
            )}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`aspect-square overflow-hidden border bg-muted ${i === active ? "border-foreground" : "border-transparent"}`}
              >
                <img src={src} alt="" loading="lazy" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{product.category}</p>
          <h1 className="mt-2 text-5xl leading-tight">{product.name}</h1>
          <p className="mt-4 text-2xl">{formatPrice(product.price)}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            {soldOut ? "Sold out" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border">
              <button type="button" aria-label="Decrease quantity" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center" aria-live="polite">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="p-3"
                onClick={() => setQty((q) => Math.min(Math.max(product.stock, 1), q + 1))}
              >
                <Plus className="size-4" />
              </button>
            </div>
            <Button
              size="lg"
              disabled={soldOut}
              className="flex-1 uppercase tracking-widest"
              onClick={() => {
                add(
                  {
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    image: images[0] ?? "",
                    stock: product.stock,
                  },
                  qty,
                );
                toast.success(`${product.name} added to cart`);
              }}
            >
              {soldOut ? "Sold out" : "Add to cart"}
            </Button>
          </div>
          <Link to="/cart" className="mt-4 inline-block text-sm underline underline-offset-4">
            View cart
          </Link>
        </div>
      </div>
      {product.video_url && (
        <div className="mt-16">
          <h2 className="text-3xl">Product demo video</h2>
          <video
            controls
            preload="none"
            {...(images[0] ? { poster: images[0] } : {})}
            className="mt-6 aspect-video w-full max-w-3xl bg-muted object-contain"
          >
            <source src={product.video_url} />
          </video>
        </div>
      )}
    </section>
  );
}
