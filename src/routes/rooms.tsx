import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import roomTwin from "@/assets/room-twin.jpg";
import roomSingle from "@/assets/room-single.jpg";
import roomExtra1 from "@/assets/room-extra-1.png";
import roomExtra2 from "@/assets/room-extra-2.png";
import { Bed, Mountain, Bath, Wifi, Coffee, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Suites — Kurraya Hills Singkawang" },
      { name: "description", content: "Deluxe Twin and Deluxe Single suites with mountain views. From Rp 600K." },
      { property: "og:title", content: "Suites — Kurraya Hills" },
      { property: "og:description", content: "Mountain-view rooms in calm, considered design." },
      { property: "og:image", content: roomTwin },
    ],
  }),
  component: RoomsPage,
});

const rooms = [
  {
    name: "Deluxe Twin Bed",
    sub: "Mountain View · 32 m²",
    desc: "Two single beds dressed in soft cotton, framed by a wide mountain-facing window. Designed for friends or family travelling close together.",
    gallery: [roomTwin, roomExtra1, roomExtra2, roomExtra1],
    features: ["2 Single Beds", "Mountain View", "Ensuite Bathroom", "Smart Wi-Fi", "In-room Coffee"],
  },
  {
    name: "Deluxe Single Bed",
    sub: "Mountain View · 30 m²",
    desc: "A king-size bed against a warm timber headboard, with full-height drapes and morning light from the east. Made for a quiet kind of luxury.",
    gallery: [roomSingle, roomExtra1, roomExtra2, roomExtra2],
    features: ["1 King Bed", "Mountain View", "Ensuite Bathroom", "Smart Wi-Fi", "In-room Coffee"],
  },
];

const prices = [
  { label: "Weekday", value: "600K", note: "Sun – Thu" },
  { label: "Weekend", value: "840K", note: "Fri – Sat" },
  { label: "High Season", value: "1.200K", note: "Holidays & Festivals" },
];

function RoomsPage() {
  return (
    <Layout>
      <PageHero
        image={roomTwin}
        eyebrow="our suites"
        title="Forty rooms. One mountain view."
        subtitle="Two room types, both facing west across the bright hills of Singkawang."
      />

      <section className="py-24 container mx-auto px-6">
        <div className="space-y-32">
          {rooms.map((r, i) => (
            <div key={r.name} className="grid lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-3 relative group">
                <div className="overflow-x-auto snap-x snap-mandatory flex gap-4 pb-4 scroll-smooth">
                  {r.gallery.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`${r.name} ${idx + 1}`}
                      className="snap-start shrink-0 w-[85%] md:w-[70%] h-[420px] object-cover rounded-sm shadow-luxe"
                      loading="lazy"
                    />
                  ))}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">← swipe gallery →</div>
              </div>
              <div className="lg:col-span-2">
                <div className="font-script text-3xl text-gold mb-2">type {String(i + 1).padStart(2, "0")}</div>
                <h2 className="font-display text-4xl md:text-5xl font-light mb-2">{r.name}</h2>
                <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6">{r.sub}</p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">{r.desc}</p>
                <ul className="grid grid-cols-2 gap-3 mb-8">
                  {r.features.map((f) => {
                    const Icon = { "Mountain View": Mountain, "Ensuite Bathroom": Bath, "Smart Wi-Fi": Wifi, "In-room Coffee": Coffee }[f] ?? Bed;
                    return (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Icon size={16} className="text-gold" /> {f}
                      </li>
                    );
                  })}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream hover:bg-emerald-deep/90 transition">
                  Reserve this room <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="font-script text-3xl text-gold mb-2">room rates</div>
          <h2 className="font-display text-5xl font-light">Transparent pricing.</h2>
          <p className="text-muted-foreground mt-3">All prices in IDR, per room per night, inclusive of breakfast.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {prices.map((p, i) => (
            <div
              key={p.label}
              className={`p-10 rounded-sm text-center border ${i === 2 ? "bg-gradient-luxe text-cream border-gold shadow-luxe" : "bg-card border-border"}`}
            >
              <div className={`text-xs uppercase tracking-[0.3em] ${i === 2 ? "text-gold" : "text-muted-foreground"}`}>{p.label}</div>
              <div className={`font-display text-6xl my-4 ${i === 2 ? "text-gradient-gold" : ""}`}>{p.value}</div>
              <div className={`text-sm ${i === 2 ? "text-cream/70" : "text-muted-foreground"}`}>{p.note}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-gold text-emerald-deep font-medium shadow-gold">
            Book your suite <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
