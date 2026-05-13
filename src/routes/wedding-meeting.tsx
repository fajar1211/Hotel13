import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import wedding from "@/assets/wedding-arch.jpg";
import meeting from "@/assets/meeting-room.jpg";
import { ChevronRight, Coffee, Utensils, Presentation, Heart } from "lucide-react";

export const Route = createFileRoute("/wedding-meeting")({
  head: () => ({
    meta: [
      { title: "Wedding & Meeting — Kurraya Hills" },
      { name: "description", content: "Dream wedding packages and corporate meeting facilities, from Rp 120K/pax." },
      { property: "og:title", content: "Wedding & Meeting — Kurraya Hills" },
      { property: "og:description", content: "Dream wedding packages and corporate meetings." },
      { property: "og:image", content: wedding },
    ],
  }),
  component: WeddingMeetingPage,
});

const meetings = [
  { price: "120K", title: "Half Day", items: ["1× Coffee Break", "1× Lunch", "Meeting Room"] },
  { price: "150K", title: "Full Day", items: ["2× Coffee Break", "1× Lunch", "Meeting Room"] },
];

function WeddingMeetingPage() {
  return (
    <Layout>
      <PageHero image={wedding} eyebrow="weddings & meetings" title="A garden ceremony. A boardroom retreat." subtitle="From your wedding day to your annual offsite — composed with the same care." />

      {/* Wedding */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-script text-3xl text-gold mb-2">dream wedding</div>
            <h2 className="font-display text-5xl font-light mb-6">Your day, our garden.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              An open-air pavilion with a floral arch, scallop velvet sofas,
              wooden chairs for your guests, and warm string lights that come
              alive at sunset.
            </p>
            <p className="text-muted-foreground mb-8">
              Every wedding at Kurraya Hills is bespoke. We work with you on
              florals, menu, music and ceremony — from intimate vows to a
              three-hundred-guest celebration.
            </p>
            <div className="bg-gradient-luxe text-cream p-8 rounded-sm">
              <div className="font-script text-3xl text-gold mb-2">dream wedding package</div>
              <div className="font-display text-3xl mb-3">Tailored to your day</div>
              <p className="text-cream/80 mb-6">Pricing is composed around your guest count, florals, menu and styling.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-emerald-deep font-medium hover:scale-105 transition-transform">
                <Heart size={16} /> Contact Now for Price
              </Link>
            </div>
          </div>
          <img src={wedding} alt="Wedding setup" className="rounded-sm shadow-luxe" loading="lazy" />
        </div>
      </section>

      {/* Meeting */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img src={meeting} alt="Meeting Room" className="rounded-sm shadow-luxe lg:order-last" loading="lazy" />
            <div>
              <div className="font-script text-3xl text-gold mb-2">meetings</div>
              <h2 className="font-display text-5xl font-light mb-6">For focused work and quiet decisions.</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Two meeting rooms, both with natural light, a podium, projector
                and full A/V support. Coffee breaks and lunch served from our
                restaurant kitchen.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {meetings.map((m, i) => (
                  <div key={m.title} className={`p-8 rounded-sm border ${i === 1 ? "bg-emerald-deep text-cream border-gold" : "bg-card border-border"}`}>
                    <div className={`text-xs uppercase tracking-[0.3em] mb-1 ${i === 1 ? "text-gold" : "text-muted-foreground"}`}>{m.title}</div>
                    <div className={`font-display text-4xl mb-1 ${i === 1 ? "text-gradient-gold" : ""}`}>Rp {m.price}</div>
                    <div className={`text-xs uppercase tracking-widest mb-5 ${i === 1 ? "text-cream/60" : "text-muted-foreground"}`}>per pax</div>
                    <ul className={`space-y-2 text-sm ${i === 1 ? "text-cream/85" : "text-muted-foreground"}`}>
                      {m.items.map((it) => {
                        const Icon = it.includes("Coffee") ? Coffee : it.includes("Lunch") ? Utensils : Presentation;
                        return <li key={it} className="flex gap-2 items-center"><Icon size={14} className="text-gold" /> {it}</li>;
                      })}
                    </ul>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream">
                Plan your meeting <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
