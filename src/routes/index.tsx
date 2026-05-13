import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import heroSign from "@/assets/hero-sign.jpg";
import aerial from "@/assets/aerial-resort.jpg";
import twilight from "@/assets/resort-twilight.jpg";
import roomTwin from "@/assets/room-twin.jpg";
import roomSingle from "@/assets/room-single.jpg";
import honeymoon from "@/assets/honeymoon-setup.jpg";
import wedding from "@/assets/wedding-arch.jpg";
import pool from "@/assets/pool-day.jpg";
import restaurant from "@/assets/restaurant-outdoor.jpg";
import dishSig from "@/assets/dish-signature.jpg";
import romantic from "@/assets/romantic-dinner.jpg";
import { ChevronRight, Sparkles, MapPin, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kurraya Hills Singkawang — Ultra Premium Mountain Resort" },
      { name: "description", content: "An exclusive 2026 retreat in Singkawang. Mountain-view suites, romantic dinners, weddings, and a signature pool & restaurant." },
      { property: "og:title", content: "Kurraya Hills Singkawang" },
      { property: "og:description", content: "An exclusive 2026 mountain retreat in Singkawang." },
      { property: "og:image", content: heroSign },
    ],
  }),
  component: Home,
});

const marqueeWords = [
  "Mountain View", "Infinity Pool", "Romantic Dinner", "Wedding Pavilion",
  "Honeymoon Suite", "Singkawang", "Est. 2026", "Private Cabanas",
];

const experiences = [
  { title: "The Suites", img: roomTwin, to: "/rooms", desc: "Mountain-view rooms in calm, considered design." },
  { title: "Romantic", img: honeymoon, to: "/romantic", desc: "Curated setups for honeymoons & anniversaries." },
  { title: "Weddings & Meetings", img: wedding, to: "/wedding-meeting", desc: "Garden ceremonies and private boardrooms." },
  { title: "Restaurant & Pool", img: restaurant, to: "/restaurant-pool", desc: "Open-air dining and a tropical pool sanctuary." },
];

function Home() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <div className="absolute inset-0 animate-ken-burns">
          <img src={heroSign} alt="Kurraya Hills" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-deep/40 via-transparent to-emerald-deep/85" />

        <div className="relative h-full container mx-auto px-6 flex flex-col justify-center items-center text-center text-cream">
          <div className="font-script text-4xl md:text-5xl text-gold mb-3 animate-fade-up" style={{ animationDelay: ".1s" }}>
            welcome to
          </div>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light leading-none mb-6 animate-fade-up" style={{ animationDelay: ".2s" }}>
            Kurraya <span className="italic text-gradient-gold">Hills</span>
          </h1>
          <div className="gold-divider w-32 mb-6 animate-fade-up" style={{ animationDelay: ".3s" }} />
          <p className="max-w-xl text-lg md:text-xl text-cream/85 mb-10 animate-fade-up" style={{ animationDelay: ".4s" }}>
            An ultra-premium mountain retreat in Singkawang — where bright skies,
            still water, and quiet luxury meet.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up" style={{ animationDelay: ".5s" }}>
            <Link to="/rooms" className="px-8 py-4 rounded-full bg-gradient-gold text-emerald-deep font-medium shadow-gold hover:scale-105 transition-transform animate-pulse-ring">
              Reserve Your Stay
            </Link>
            <Link to="/about" className="px-8 py-4 rounded-full border border-cream/40 text-cream backdrop-blur-sm hover:bg-cream/10 transition">
              Discover the Estate
            </Link>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/70 text-xs tracking-[0.4em]">
            <span>SCROLL</span>
            <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-pulse" />
          </div>
        </div>

        {/* Floating decorative orb */}
        <div className="hidden md:block absolute top-1/3 right-10 w-40 h-40 rounded-full border border-gold/30 animate-spin-slow">
          <div className="absolute inset-4 rounded-full border border-gold/20" />
        </div>
      </section>

      {/* MARQUEE 1 */}
      <section className="bg-emerald-deep text-cream py-6 border-y border-gold/20 overflow-hidden">
        <div className="marquee marquee-fast">
          <div className="marquee-track">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="font-display text-2xl md:text-3xl flex items-center gap-12">
                {w} <Sparkles size={16} className="text-gold" />
              </span>
            ))}
          </div>
          <div className="marquee-track" aria-hidden>
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="font-display text-2xl md:text-3xl flex items-center gap-12">
                {w} <Sparkles size={16} className="text-gold" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-28 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src={aerial} alt="Aerial view" className="rounded-sm shadow-luxe w-full" loading="lazy" />
            <div className="absolute -bottom-8 -right-8 bg-cream p-6 shadow-luxe hidden md:block animate-float-slow">
              <div className="font-script text-4xl text-gold leading-none">Since</div>
              <div className="font-display text-5xl">2026</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">A New Era</div>
            </div>
          </div>
          <div>
            <div className="font-script text-3xl text-gold mb-2">our story</div>
            <h2 className="font-display text-5xl md:text-6xl font-light mb-6">
              The mountains kept this <span className="italic">secret</span> for us.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Carved into the bright hills of Singkawang, Kurraya Hills is a
              private estate built around three things — clear water, open
              horizons, and quiet hospitality. Every suite, every plate, every
              moment is composed in detail.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-emerald-deep font-medium border-b border-gold pb-1 hover:gap-4 transition-all">
              Read our story <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* EXPERIENCES GRID */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-script text-3xl text-gold mb-2">experiences</div>
            <h2 className="font-display text-5xl md:text-6xl font-light">Composed in detail</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((e, i) => (
              <Link
                key={e.title}
                to={e.to}
                className="group relative h-[380px] overflow-hidden rounded-sm shadow-luxe block"
                style={{ marginTop: i % 2 === 1 ? "3rem" : 0 }}
              >
                <img
                  src={e.img}
                  alt={e.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/95 via-emerald-deep/30 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-cream">
                  <h3 className="font-display text-3xl md:text-4xl mb-2">{e.title}</h3>
                  <p className="text-cream/80 text-sm mb-4 max-w-sm">{e.desc}</p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm tracking-wider uppercase">
                    Discover <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PARALLAX-LIKE BAND */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 animate-ken-burns">
          <img src={twilight} alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-emerald-deep/70" />
        <div className="relative container mx-auto px-6 text-center text-cream">
          <Sparkles className="mx-auto text-gold mb-4" />
          <h2 className="font-display text-4xl md:text-6xl font-light max-w-3xl mx-auto leading-tight">
            "Twilight here doesn't fade — it <span className="italic text-gradient-gold">lingers</span>."
          </h2>
          <p className="mt-6 text-cream/75 text-sm tracking-[0.3em] uppercase">
            — A guest, October 2026
          </p>
        </div>
      </section>

      {/* SIGNATURE OFFER */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="bg-gradient-luxe text-cream p-12 md:p-16 rounded-sm relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold/10 animate-pulse" />
            <div className="font-script text-3xl text-gold mb-2">limited setup</div>
            <h3 className="font-display text-4xl md:text-5xl mb-4">Honeymoon Setup</h3>
            <div className="text-6xl font-display text-gradient-gold mb-6">Rp 250K<span className="text-xl text-cream/70">/nett</span></div>
            <ul className="space-y-3 text-cream/85 mb-8">
              <li className="flex gap-2"><Star size={16} className="text-gold mt-1" /> Inclusive room set up — anniversary, honeymoon, wedding</li>
              <li className="flex gap-2"><Star size={16} className="text-gold mt-1" /> Slice of celebration cake</li>
              <li className="flex gap-2"><Star size={16} className="text-gold mt-1" /> Exclusive room price</li>
            </ul>
            <Link to="/romantic" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-emerald-deep font-medium hover:scale-105 transition-transform">
              Add to your stay <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={honeymoon} alt="" className="w-full h-full object-cover rounded-sm" loading="lazy" />
            <div className="grid gap-4">
              <img src={romantic} alt="" className="w-full h-1/2 object-cover rounded-sm" loading="lazy" />
              <img src={dishSig} alt="" className="w-full h-1/2 object-cover rounded-sm" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE MARQUEE */}
      <section className="py-16 overflow-hidden bg-secondary/30">
        <div className="marquee marquee-reverse">
          <div className="marquee-track">
            {[pool, restaurant, roomSingle, wedding, twilight, romantic, aerial].map((src, i) => (
              <img key={i} src={src} alt="" className="h-64 w-96 object-cover rounded-sm shadow-md" loading="lazy" />
            ))}
          </div>
          <div className="marquee-track" aria-hidden>
            {[pool, restaurant, roomSingle, wedding, twilight, romantic, aerial].map((src, i) => (
              <img key={i} src={src} alt="" className="h-64 w-96 object-cover rounded-sm shadow-md" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-24 container mx-auto px-6 text-center">
        <MapPin className="mx-auto text-gold mb-4" />
        <div className="font-script text-3xl text-gold mb-2">find us</div>
        <h2 className="font-display text-5xl mb-4">Singkawang, West Kalimantan</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">
          A 20-minute drive from the city centre, set among the bright hills.
        </p>
        <a
          href="https://maps.google.com/?q=Singkawang"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-cream transition"
        >
          Open in Google Maps <ChevronRight size={16} />
        </a>
      </section>
    </Layout>
  );
}
