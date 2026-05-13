import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import honeymoon from "@/assets/honeymoon-setup.jpg";
import romantic from "@/assets/romantic-dinner.jpg";
import romanticCouple from "@/assets/romantic-couple.jpg";
import dishSig from "@/assets/dish-signature.jpg";
import { Heart, Cake, Flower2, ChevronRight, Star } from "lucide-react";

export const Route = createFileRoute("/romantic")({
  head: () => ({
    meta: [
      { title: "Romantic Experience — Kurraya Hills" },
      { name: "description", content: "Honeymoon setup, anniversary celebrations, and romantic dinners under the stars." },
      { property: "og:title", content: "Romantic Experience — Kurraya Hills" },
      { property: "og:description", content: "Honeymoon setup, anniversary celebrations, and romantic dinners." },
      { property: "og:image", content: honeymoon },
    ],
  }),
  component: RomanticPage,
});

const dinners = [
  { price: "350K", title: "Le Petit", items: ["Welcome mocktail", "3-course set menu", "Candle table setup"] },
  { price: "450K", title: "Le Jardin", items: ["Welcome cocktail", "4-course set menu", "Floral table setup", "Dessert with sparkler"] },
  { price: "550K", title: "Le Royale", items: ["Champagne toast", "5-course tasting menu", "Private musician", "Floral arch + photographer"] },
];

function RomanticPage() {
  return (
    <Layout>
      <PageHero image={honeymoon} eyebrow="for two" title="A celebration, set in candlelight." subtitle="From a honeymoon arrival to a private dinner under string lights — we set the scene." />

      {/* Honeymoon Setup */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <img src={honeymoon} alt="Honeymoon Setup" className="rounded-sm shadow-luxe" loading="lazy" />
          <div>
            <div className="font-script text-3xl text-gold mb-2">signature setup</div>
            <h2 className="font-display text-5xl font-light mb-2">Honeymoon Setup</h2>
            <div className="font-display text-6xl text-gradient-gold my-4">Rp 250K<span className="text-xl text-muted-foreground">/nett</span></div>
            <p className="text-muted-foreground mb-6">Inclusive room set up for anniversary, honeymoon, or wedding.</p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3"><Heart className="text-gold mt-1" size={18} /> Rose petals, swan towels, candle light</li>
              <li className="flex gap-3"><Cake className="text-gold mt-1" size={18} /> Slice of celebration cake</li>
              <li className="flex gap-3"><Star className="text-gold mt-1" size={18} /> Exclusive room price</li>
              <li className="flex gap-3"><Flower2 className="text-gold mt-1" size={18} /> Floral garnish & welcome card</li>
            </ul>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-emerald-deep font-medium shadow-gold">
              Add to your stay <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Romantic Dinner Packages */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-script text-3xl text-gold mb-2">romantic dinner</div>
            <h2 className="font-display text-5xl font-light">Three ways to celebrate.</h2>
            <p className="text-muted-foreground mt-3">Restaurant packages — for two, served on the terrace.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {dinners.map((d, i) => (
              <div key={d.title} className={`p-10 rounded-sm transition-all hover:-translate-y-2 ${i === 1 ? "bg-gradient-luxe text-cream shadow-luxe" : "bg-card border border-border shadow-sm"}`}>
                <div className={`font-script text-2xl mb-1 ${i === 1 ? "text-gold" : "text-gold"}`}>package</div>
                <h3 className="font-display text-3xl mb-4">{d.title}</h3>
                <div className={`font-display text-5xl mb-6 ${i === 1 ? "text-gradient-gold" : ""}`}>Rp {d.price}</div>
                <ul className={`space-y-2 text-sm mb-8 ${i === 1 ? "text-cream/85" : "text-muted-foreground"}`}>
                  {d.items.map((it) => <li key={it} className="flex gap-2">· {it}</li>)}
                </ul>
                <Link to="/contact" className={`inline-flex items-center gap-2 text-sm ${i === 1 ? "text-gold" : "text-emerald-deep"}`}>
                  Reserve this evening <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero band */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 animate-ken-burns"><img src={romanticCouple} alt="" className="w-full h-full object-cover" loading="lazy" /></div>
        <div className="absolute inset-0 bg-emerald-deep/60" />
        <div className="container mx-auto px-6 relative text-center text-cream">
          <Heart className="mx-auto text-gold mb-4" />
          <h2 className="font-display text-4xl md:text-6xl font-light max-w-3xl mx-auto leading-tight">
            "Set the table. Light the candles. <span className="italic text-gradient-gold">Leave the rest to us.</span>"
          </h2>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 text-center">
        <img src={dishSig} alt="" className="w-48 h-48 mx-auto rounded-full object-cover shadow-luxe mb-6" loading="lazy" />
        <h3 className="font-display text-3xl mb-3">Curated by our Executive Chef</h3>
        <p className="text-muted-foreground max-w-xl mx-auto">Each menu changes seasonally and may be tailored for dietary needs — please share your details when reserving.</p>
      </section>
    </Layout>
  );
}
