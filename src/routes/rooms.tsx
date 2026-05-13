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
    img: roomTwin,
    features: ["2 Single Beds", "Mountain View", "Ensuite Bathroom", "Smart Wi-Fi", "In-room Coffee"],
  },
  {
    name: "Deluxe Single Bed",
    sub: "Mountain View · 30 m²",
    desc: "A king-size bed against a warm timber headboard, with full-height drapes and morning light from the east. Made for a quiet kind of luxury.",
    img: roomSingle,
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
            <div key={r.name} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 ? "lg:[&>*:first-child]:order-last" : ""}`}>
              <div className="relative group">
                <img src={r.img} alt={r.name} className="w-full rounded-sm shadow-luxe" loading="lazy" />
                <div className="absolute -bottom-6 -right-6 bg-gradient-gold p-4 px-6 shadow-gold hidden md:block">
                  <div className="text-xs uppercase tracking-widest text-emerald-deep/70">From</div>
                  <div className="font-display text-3xl text-emerald-deep">Rp 600K</div>
                </div>
              </div>
              <div>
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

      {/* Bathroom feature */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-script text-3xl text-gold mb-2">the bathroom</div>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Sit-down toilet, walk-in shower.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Each room includes a modern ensuite — wide vanity, oval mirror,
              warm wood door, soft ambient lighting, and curated amenities.
            </p>
            <p className="text-muted-foreground">
              Sit-down (closet duduk) toilet · Rain shower · Premium toiletries · Plush towels
            </p>
          </div>
          <img src={bathroom} alt="Bathroom" className="rounded-sm shadow-luxe" loading="lazy" />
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
