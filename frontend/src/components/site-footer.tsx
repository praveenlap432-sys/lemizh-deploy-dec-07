import { Link } from "@tanstack/react-router";
import { Instagram, Youtube } from "lucide-react";

import { BUSINESS } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl">Le Amizh</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Perfumes, makeup and personal care, made to feel quietly luxurious.
          </p>
          <div className="mt-4 flex gap-4">
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" aria-label="Le Amizh on Instagram">
              <Instagram className="size-5 text-muted-foreground hover:text-foreground" />
            </a>
            <a href={BUSINESS.youtube} target="_blank" rel="noreferrer" aria-label="Le Amizh on YouTube">
              <Youtube className="size-5 text-muted-foreground hover:text-foreground" />
            </a>
          </div>
        </div>
        <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p className="mb-1 text-xs uppercase tracking-[0.2em] text-foreground">Explore</p>
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <Link to="/gallery" className="hover:text-foreground">Gallery</Link>
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </nav>
        <div className="text-sm text-muted-foreground">
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-foreground">Contact us</p>
          <p>{BUSINESS.name}</p>
          <p>{BUSINESS.address}</p>
          <p className="mt-2">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-foreground">{BUSINESS.email}</a>
          </p>
          <p>
            <a href={BUSINESS.phoneHref} className="hover:text-foreground">{BUSINESS.phone}</a>
          </p>
          <p className="mt-2">Timing: {BUSINESS.hours}</p>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Le Amizh. All rights reserved.
      </div>
    </footer>
  );
}
