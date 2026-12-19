import React from "react";
import { Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
              SPLASH <span className="text-primary">BROS</span>
            </h3>
            <p className="text-ink-muted max-w-sm">
              Premium mobile &amp; drop-off detailing for cars and boats, serving
              Waterloo, WI and the Buckeye / Phoenix-metro area in Arizona. We bring
              the showroom shine to your driveway — or you drop off, we handle the rest.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-ink-muted">
              <li><a href={siteConfig.phoneHref} className="hover:text-primary transition-colors">{siteConfig.phoneDisplay}</a></li>
              <li>Drop-Off: {siteConfig.hours.dropOff}</li>
              <li>Mobile: {siteConfig.hours.mobile}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Service Areas</h4>
            <ul className="space-y-2 text-ink-muted text-sm">
              <li>WI Drop-Off: {siteConfig.locations.wisconsin.dropOffAddress}</li>
              <li>AZ Drop-Off: {siteConfig.locations.arizona.dropOffAddress}</li>
              <li>Mobile service available in both areas</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Splash Bros Detailing on Instagram"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white"
                data-testid="social-ig"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-ink-muted mt-3">{siteConfig.instagramHandle}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-ink-muted">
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
