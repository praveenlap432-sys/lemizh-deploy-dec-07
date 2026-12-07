import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Youtube } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { BUSINESS } from "@/lib/business";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(2000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Le Amizh" },
      { name: "description", content: "Get in touch with Le Amizh, Tamilnadu, India." },
      { property: "og:title", content: "Contact — Le Amizh" },
      { property: "og:description", content: "Get in touch with Le Amizh, Tamilnadu, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const send = useMutation({
    mutationFn: async () => {
      const parsed = schema.safeParse(form);
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Please check the form");
      await api("/contact", {method:"POST",body:JSON.stringify(parsed.data)});
    },
    onSuccess: () => {
      toast.success("Thank you — we'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    },
    onError: (e) => toast.error(e.message),
  });

  return (
    <section className="mx-auto grid max-w-5xl gap-12 px-4 py-16 md:grid-cols-2">
      <div>
        <h1 className="text-5xl">Contact us</h1>
        <div className="mt-8 space-y-1 text-muted-foreground">
          <p className="text-foreground">{BUSINESS.name}</p>
          <p>{BUSINESS.address}</p>
          <p className="pt-3">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-foreground">{BUSINESS.email}</a>
          </p>
          <p>
            <a href={BUSINESS.phoneHref} className="hover:text-foreground">{BUSINESS.phone}</a>
          </p>
          <p className="pt-3">Timing: {BUSINESS.hours}</p>
        </div>
        <div className="mt-6 flex gap-5 text-sm">
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
            <Instagram className="size-4" /> Instagram
          </a>
          <a href={BUSINESS.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
            <Youtube className="size-4" /> YouTube
          </a>
        </div>
      </div>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          send.mutate();
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" rows={5} maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        </div>
        <Button type="submit" size="lg" disabled={send.isPending} className="w-full uppercase tracking-widest">
          {send.isPending ? "Sending…" : "Send message"}
        </Button>
      </form>
    </section>
  );
}
