import { describe, expect, it } from "vitest";

import { addToCart, cartCount, cartTotal, setQuantity, type CartProduct } from "@/lib/cart";

const perfume: CartProduct = {
  productId: "p1",
  slug: "perfume",
  name: "Perfume",
  price: 2499,
  image: "",
  stock: 3,
};
const lipstick: CartProduct = { ...perfume, productId: "p2", name: "Lipstick", price: 699, stock: 10 };

describe("cart", () => {
  it("totals price times quantity across products", () => {
    let items = addToCart([], perfume, 2);
    items = addToCart(items, lipstick, 1);
    expect(cartTotal(items)).toBe(2499 * 2 + 699);
    expect(cartCount(items)).toBe(3);
  });

  it("never adds more than the stock on hand", () => {
    let items = addToCart([], perfume, 2);
    items = addToCart(items, perfume, 5);
    expect(items[0]?.quantity).toBe(3);
  });

  it("removes a line when its quantity is set to zero", () => {
    const items = setQuantity(addToCart([], perfume, 1), "p1", 0);
    expect(items).toHaveLength(0);
  });
});
