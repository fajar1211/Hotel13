import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="relative bg-gradient-luxe text-cream pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] bg-[length:24px_24px]" />
      <div className="container mx-auto px-6 relative">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="" width={44} height={44} className="h-11 w-11 object-contain" loading="lazy" />
              <div className="font-display text-2xl">Kurraya Hills</div>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              A retreat suspended between mountain and sky. Where every detail
              is composed for those who notice.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-display text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><Link to="/about" className="hover:text-gold transition">The Estate</Link></li>
              <li><Link to="/rooms" className="hover:text-gold transition">Suites</Link></li>
              <li><Link to="/romantic" className="hover:text-gold transition">Romantic Experience</Link></li>
              <li><Link to="/wedding-meeting" className="hover:text-gold transition">Weddings</Link></li>
              <li><Link to="/restaurant-pool" className="hover:text-gold transition">Restaurant</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-display text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex gap-2"><MapPin size={16} className="mt-0.5 text-gold shrink-0" /><span>Singkawang, Kalimantan Barat, Indonesia</span></li>
              <li className="flex gap-2"><Phone size={16} className="mt-0.5 text-gold shrink-0" /><span>+62 812-0000-0000</span></li>
              <li className="flex gap-2"><Mail size={16} className="mt-0.5 text-gold shrink-0" /><span>hello@kurrayahills.com</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-display text-lg mb-4">Follow</h4>
            <div className="flex gap-3 mb-6">
              {[
                { Icon: Instagram, href: "https://instagram.com" },
                { Icon: Facebook, href: "https://facebook.com" },
                { Icon: Youtube, href: "https://youtube.com" },
                { Icon: MapPin, href: "https://maps.google.com/?q=Kurraya+Hills+Singkawang" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:text-emerald-deep hover:border-gold transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-xs text-cream/50">Open daily · 24 hours</p>
          </div>
        </div>

        <div className="gold-divider mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <div>© 2026 Kurraya Hills · Singkawang. All rights reserved.</div>
          <div className="font-script text-gold text-base">Crafted with grace</div>
        </div>
      </div>
    </footer>
  );
}
