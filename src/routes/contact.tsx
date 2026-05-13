import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import twilight from "@/assets/resort-twilight.jpg";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Kurraya Hills Singkawang" },
      { name: "description", content: "Reach Kurraya Hills — book a suite, plan a wedding, or join us for dinner." },
      { property: "og:title", content: "Contact — Kurraya Hills" },
      { property: "og:description", content: "Reach Kurraya Hills Singkawang." },
      { property: "og:image", content: twilight },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <Layout>
      <PageHero image={twilight} eyebrow="get in touch" title="We'd love to hear from you." subtitle="For reservations, weddings, dining, or simply a question — write to us." />

      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="font-script text-3xl text-gold mb-1">visit</div>
              <h3 className="font-display text-3xl mb-3">Kurraya Hills</h3>
              <p className="text-muted-foreground flex gap-2"><MapPin size={18} className="text-gold mt-1 shrink-0" /> Singkawang, Kalimantan Barat, Indonesia</p>
            </div>

            <div className="space-y-3">
              <a href="tel:+6281200000000" className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-emerald-deep transition">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <div className="font-medium">+62 812-0000-0000</div>
                </div>
              </a>
              <a href="https://wa.me/6281200000000" className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-emerald-deep transition">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="font-medium">Chat with reception</div>
                </div>
              </a>
              <a href="mailto:hello@kurrayahills.com" className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-emerald-deep transition">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                  <div className="font-medium">hello@kurrayahills.com</div>
                </div>
              </a>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Follow our journal</div>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "https://instagram.com" },
                  { Icon: Facebook, href: "https://facebook.com" },
                  { Icon: Youtube, href: "https://youtube.com" },
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-emerald-deep hover:text-cream hover:border-emerald-deep transition">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="lg:col-span-3 bg-card border border-border p-8 md:p-10 rounded-sm shadow-sm space-y-5"
          >
            <h3 className="font-display text-3xl mb-2">Send a message</h3>
            <p className="text-sm text-muted-foreground mb-4">We typically respond within a few hours.</p>

            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Your name" className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-sm focus:outline-none focus:border-gold" />
              <input required type="email" placeholder="Email" className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-sm focus:outline-none focus:border-gold" />
            </div>
            <select className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-sm focus:outline-none focus:border-gold">
              <option>Room reservation</option>
              <option>Wedding inquiry</option>
              <option>Romantic / Honeymoon setup</option>
              <option>Meeting / event</option>
              <option>Restaurant booking</option>
              <option>Other</option>
            </select>
            <textarea required rows={5} placeholder="Tell us a little about your visit…" className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-sm focus:outline-none focus:border-gold resize-none" />
            <button type="submit" className="w-full py-4 rounded-full bg-gradient-gold text-emerald-deep font-medium shadow-gold hover:scale-[1.02] transition-transform">
              {sent ? "Thank you — we'll be in touch." : "Send message"}
            </button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24 container mx-auto px-6">
        <div className="rounded-sm overflow-hidden shadow-luxe border border-border">
          <iframe
            title="Kurraya Hills location"
            src="https://www.google.com/maps?q=Singkawang,+West+Kalimantan,+Indonesia&output=embed"
            className="w-full h-[480px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </Layout>
  );
}
