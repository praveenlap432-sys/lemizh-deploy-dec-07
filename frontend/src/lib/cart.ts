export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  quantity: number;
};

export type CartProduct = Omit<CartItem, "quantity">;

function clampQuantity(quantity: number, stock: number): number {
  return Math.max(0, Math.min(Math.floor(quantity), stock));
}

/** Adds a product; the quantity never goes above the stock on hand. */
export function addToCart(items: CartItem[], product: CartProduct, quantity = 1): CartItem[] {
  const existing = items.find((i) => i.productId === product.productId);
  const next = clampQuantity((existing?.quantity ?? 0) + quantity, product.stock);
  if (next === 0) return items.filter((i) => i.productId !== product.productId);
  if (existing) {
    return items.map((i) =>
      i.productId === product.productId ? { ...product, quantity: next } : i,
    );
  }
  return [...items, { ...product, quantity: next }];
}

/** Sets a line's quantity; zero or less removes the line. */
export function setQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  return items
    .map((i) =>
      i.productId === productId ? { ...i, quantity: clampQuantity(quantity, i.stock) } : i,
    )
    .filter((i) => i.quantity > 0);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}
