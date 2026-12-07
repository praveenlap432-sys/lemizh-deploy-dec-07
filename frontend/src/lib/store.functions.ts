import { api } from "./api";

// Static preview data keeps the storefront visible while the separate API is being started.
// Live MongoDB data automatically takes over as soon as the backend is reachable.
const demoProducts = [
  { id: "demo-noir-oud", slug: "noir-oud-eau-de-parfum", name: "Noir Oud Eau de Parfum", category: "Perfumes", description: "A deep, smoky oud wrapped in amber and soft vanilla. Long-lasting and unmistakable. 100 ml.", price: 2499, stock: 25, images: ["/demo/noir-oud-1.jpg", "/demo/noir-oud-2.jpg", "/demo/noir-oud-3.jpg"], video_url: "/demo/noir-oud.mp4", is_active: true },
  { id: "demo-blanc-musk", slug: "blanc-musk-eau-de-parfum", name: "Blanc Musk Eau de Parfum", category: "Perfumes", description: "Clean white musk with a hint of jasmine and cotton. Fresh from morning to night. 100 ml.", price: 1999, stock: 30, images: ["/demo/blanc-musk-1.jpg", "/demo/blanc-musk-2.jpg", "/demo/blanc-musk-3.jpg"], video_url: "/demo/blanc-musk.mp4", is_active: true },
  { id: "demo-velvet-lipstick", slug: "velvet-matte-lipstick", name: "Velvet Matte Lipstick", category: "Makeup", description: "Rich colour in one swipe with a comfortable, non-drying matte finish.", price: 699, stock: 60, images: ["/demo/velvet-lipstick-1.jpg", "/demo/velvet-lipstick-2.jpg", "/demo/velvet-lipstick-3.jpg"], video_url: "/demo/velvet-lipstick.mp4", is_active: true },
  { id: "demo-silk-foundation", slug: "silk-skin-foundation", name: "Silk Skin Foundation", category: "Makeup", description: "Lightweight, buildable coverage that leaves a natural silk finish. 30 ml.", price: 1299, stock: 40, images: ["/demo/silk-foundation-1.jpg", "/demo/silk-foundation-2.jpg", "/demo/silk-foundation-3.jpg"], video_url: "/demo/silk-foundation.mp4", is_active: true },
  { id: "demo-rose-serum", slug: "rose-dew-face-serum", name: "Rose Dew Face Serum", category: "Skincare", description: "A hydrating daily serum with rose water and hyaluronic acid for a soft glow. 30 ml.", price: 899, stock: 35, images: ["/demo/rose-serum-1.jpg", "/demo/rose-serum-2.jpg", "/demo/rose-serum-3.jpg"], video_url: "/demo/rose-serum.mp4", is_active: true },
  { id: "demo-cashmere-lotion", slug: "cashmere-body-lotion", name: "Cashmere Body Lotion", category: "Body care", description: "A fast-absorbing lotion with shea butter that leaves skin soft all day. 250 ml.", price: 549, stock: 50, images: ["/demo/cashmere-lotion-1.jpg", "/demo/cashmere-lotion-2.jpg", "/demo/cashmere-lotion-3.jpg"], video_url: "/demo/cashmere-lotion.mp4", is_active: true },
];

const demoBanners = [
  { id: "demo-banner-1", sort_order: 1, title: "The art of quiet luxury", subtitle: "Signature perfumes crafted to linger.", cta_label: "Shop perfumes", image_url: "/demo/banner-1.jpg" },
  { id: "demo-banner-2", sort_order: 2, title: "Makeup, pared back", subtitle: "Soft mattes and silk finishes for every day.", cta_label: "Shop makeup", image_url: "/demo/banner-2.jpg" },
  { id: "demo-banner-3", sort_order: 3, title: "Skin that feels like yours", subtitle: "Gentle serums and daily essentials.", cta_label: "Shop skincare", image_url: "/demo/banner-3.jpg" },
  { id: "demo-banner-4", sort_order: 4, title: "New season arrivals", subtitle: "Discover the latest from Le Amizh.", cta_label: "Shop new in", image_url: "/demo/banner-4.jpg" },
];

export const listProducts = async () => {
  try {
    return await api<any[]>("/products");
  } catch {
    return demoProducts;
  }
};

export const getProduct = async ({ data }: { data: { slug: string } }) => {
  try {
    return await api<any>(`/products/${encodeURIComponent(data.slug)}`);
  } catch {
    return demoProducts.find((product) => product.slug === data.slug) ?? null;
  }
};

export const listBanners = async () => {
  try {
    return await api<any[]>("/banners");
  } catch {
    return demoBanners;
  }
};
