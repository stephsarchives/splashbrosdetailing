import React from "react";
import { Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Footer() {
  return (
    <footer className="bg-card border-t border-white/5 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
              SPLASH <span className="text-primary">BROS</span>
            </h3>
            <p className="text-muted-foreground max-w-sm">
              Premium mobile &amp; drop-off detailing for cars and boats, serving
              Waterloo, WI and Jefferson County. We bring the showroom shine to your
              driveway — or you drop off, we handle the rest.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="tel:6029350547" className="hover:text-primary transition-colors">602-935-0547</a></li>
              <li>Drop-Off: Mon–Fri, 9am–5pm</li>
              <li>Mobile: Mon–Fri, 7am–4pm</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Service Area</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Drop-Off: {siteConfig.dropOffAddress}</li>
              <li>{siteConfig.city}, {siteConfig.state} {siteConfig.postalCode}</li>
              <li>Mobile service across Jefferson County</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/splashbrosdetailco/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Splash Bros Detailing on Instagram"
                className="w-10 h-10 rounded-full bg-background border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white"
                data-testid="social-ig"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-3">@splashbrosdetailco</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Splash Bros Detailing. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <button onClick={() => scrollTo("policy")} className="hover:text-primary transition-colors">
              Service Policy
            </button>
            <button onClick={() => scrollTo("faq")} className="hover:text-primary transition-colors">
              FAQ
            </button>
            <a href="tel:6029350547" className="hover:text-primary transition-colors">
              Call Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
