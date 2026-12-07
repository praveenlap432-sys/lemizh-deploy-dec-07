import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/hooks/use-cart";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const resultSchema = z.object({ order_number: z.number(), total: z.number() });

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — Le Amizh" },
      { name: "description", content: "Review your cart and place your Le Amizh order." },
      { property: "og:title", content: "Cart — Le Amizh" },
      { property: "og:description", content: "Review your cart and place your Le Amizh order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { items, total, setQty, remove, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "razorpay">("cod");
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{ order_number: number; total: number; payment_method: "cod" | "razorpay" } | null>(null);

  async function submitOrder() {
    setBusy(true);
    try {
      const payload = { ...form, items: items.map(i => ({ product_id: i.productId, quantity: i.quantity })) };
      if (paymentMethod === "cod") {
        const result = resultSchema.parse(await api("/orders", { method: "POST", body: JSON.stringify({ ...payload, payment_method: "cod" }) }));
        setPlaced({ ...result, payment_method: "cod" }); clear(); return;
      }
      const payment = await api<{id:string;amount:number;currency:string;key_id:string;order_number:number;total:number}>("/payments/razorpay/order", { method: "POST", body: JSON.stringify(payload) });
      if (!(window as any).Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script"); script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve(); script.onerror = () => reject(new Error("Could not load Razorpay checkout")); document.body.appendChild(script);
        });
      }
      const RazorpayCheckout = (window as any).Razorpay;
      const checkout = new RazorpayCheckout({ key: payment.key_id, amount: payment.amount, currency: payment.currency, name: "Le Amizh", description: `Order #${payment.order_number}`, order_id: payment.id,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        handler: async (response: {razorpay_order_id:string;razorpay_payment_id:string;razorpay_signature:string}) => {
          try { const verified = await api<{verified:boolean;order_number:number;total:number}>("/payments/razorpay/verify", { method: "POST", body: JSON.stringify(response) });
            if (!verified.verified) throw new Error("Payment could not be verified"); setPlaced({order_number:verified.order_number,total:verified.total,payment_method:"razorpay"}); clear();
          } catch (error) { toast.error(error instanceof Error ? error.message : "Payment verification failed"); }
        }, modal: { ondismiss: () => toast.message("Payment was not completed") }
      }); checkout.open();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not place order"); }
    finally { setBusy(false); }
  }

  if (placed) {
    return (
      <section className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-4xl">Thank you!</h1>
        <p className="mt-4 text-muted-foreground">
          Your order #{placed.order_number} for {formatPrice(placed.total)} is placed. {placed.payment_method === "cod" ? "You pay in cash when it arrives." : "Your online payment was successful."}
        </p>
        <Button asChild className="mt-8">
          <Link to="/shop">Continue shopping</Link>
        </Button>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-4xl">Your cart is empty</h1>
        <Button asChild className="mt-8">
          <Link to="/shop">Go to shop</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        <h1 className="text-4xl">Your cart</h1>
        <ul className="mt-8 divide-y border-y">
          {items.map((item) => (
            <li key={item.productId} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-4">
              <img src={item.image} alt="" className="h-24 w-20 shrink-0 bg-muted object-cover" />
              <div className="min-w-0">
                <Link to="/product/$slug" params={{ slug: item.slug }} className="block truncate text-xl font-display">
                  {item.name}
                </Link>
                <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                <div className="mt-2 flex w-fit items-center border">
                  <button type="button" className="p-2" aria-label={`Decrease ${item.name}`} onClick={() => setQty(item.productId, item.quantity - 1)}>
                    <Minus className="size-3" />
                  </button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <button type="button" className="p-2" aria-label={`Increase ${item.name}`} onClick={() => setQty(item.productId, item.quantity + 1)}>
                    <Plus className="size-3" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p>{formatPrice(item.price * item.quantity)}</p>
                <button type="button" className="mt-2 text-muted-foreground hover:text-foreground" aria-label={`Remove ${item.name}`} onClick={() => remove(item.productId)}>
                  <Trash2 className="size-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex justify-between text-xl">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </p>
      </div>
      <form
        className="h-fit space-y-4 bg-surface p-6"
        onSubmit={(e) => {
          e.preventDefault();
          void submitOrder();
        }}
      >
        <h2 className="text-3xl">Delivery details</h2>
        <div className="space-y-2">
          <Label htmlFor="c-name">Full name</Label>
          <Input id="c-name" required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-phone">Phone</Label>
          <Input id="c-phone" required type="tel" minLength={6} maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-email">Email (optional)</Label>
          <Input id="c-email" type="email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="c-address">Delivery address</Label>
          <Textarea id="c-address" required minLength={5} maxLength={500} rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div className="space-y-3 border bg-background p-4 text-sm"><p className="font-medium">Payment method</p><label className="flex items-center gap-2"><input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")}/>Cash on delivery</label><label className="flex items-center gap-2"><input type="radio" name="payment" checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")}/>Pay online (Razorpay)</label></div>
        <Button type="submit" size="lg" disabled={busy} className="w-full uppercase tracking-widest">
          {busy ? "Processing…" : `${paymentMethod === "cod" ? "Place order" : "Pay now"} · ${formatPrice(total)}`}
        </Button>
      </form>
    </section>
  );
}
