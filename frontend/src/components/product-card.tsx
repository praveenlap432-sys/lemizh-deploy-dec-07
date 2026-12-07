import { Link } from "@tanstack/react-router";

import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/store-queries";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-muted">
        {image && (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.stock === 0 && (
          <span className="absolute left-3 top-3 bg-background px-2 py-1 text-[10px] uppercase tracking-widest">
            Sold out
          </span>
        )}
      </div>
      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.category}</p>
      <h3 className="mt-1 text-xl leading-tight">{product.name}</h3>
      <p className="mt-1 text-sm">{formatPrice(product.price)}</p>
    </Link>
  );
}
