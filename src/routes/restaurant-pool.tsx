import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import restaurant from "@/assets/restaurant-outdoor.jpg";
import pool from "@/assets/pool-day.jpg";
import dishSig from "@/assets/dish-signature.jpg";
import dishApp from "@/assets/dish-appetizer.jpg";
import dishMain from "@/assets/dish-main.jpg";
import dishDes from "@/assets/dish-dessert.jpg";
import dishDrink from "@/assets/dish-drink.jpg";
import { ChevronRight, Waves, Sun } from "lucide-react";

export const Route = createFileRoute("/restaurant-pool")({
  head: () => ({
    meta: [
      { title: "Restaurant & Pool — Kurraya Hills" },
      { name: "description", content: "Open-air dining, signature menu, and a tropical pool sanctuary. Pool from Rp 20K." },
      { property: "og:title", content: "Restaurant & Pool — Kurraya Hills" },
      { property: "og:description", content: "Signature menu and a tropical pool sanctuary." },
      { property: "og:image", content: restaurant },
    ],
  }),
  component: RestaurantPoolPage,
});

const menu = [
  { img: dishApp, name: "Smoked Scallop", cat: "Appetizer", price: "85K", desc: "Pan-seared scallop, citrus emulsion, micro herbs." },
  { img: dishSig, name: "Chef's Signature", cat: "Signature", price: "165K", desc: "Edible flowers, gold leaf, seasonal sauce." },
  { img: dishMain, name: "Wagyu Grill", cat: "Main", price: "295K", desc: "Grilled wagyu, roasted vegetables, red wine reduction." },
  { img: dishDes, name: "Lava Royale", cat: "Dessert", price: "75K", desc: "Warm chocolate, raspberry coulis, gold leaf, vanilla quenelle." },
  { img: dishDrink, name: "Hills Sunset", cat: "Cocktail", price: "95K", desc: "Smoked tropical cocktail, orchid garnish." },
  { img: dishApp, name: "Garden Tasting", cat: "Tasting", price: "350K", desc: "5-course chef tasting menu — changes weekly." },
];

function RestaurantPoolPage() {
  return (
    <Layout>
      <PageHero image={restaurant} eyebrow="restaurant & pool" title="Open-air dining. A pool with a view." subtitle="Two of our most-loved spaces — for long lunches, quiet swims, and golden-hour dinners." />

      {/* Restaurant intro */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <img src={restaurant} alt="Restaurant" className="rounded-sm shadow-luxe" loading="lazy" />
          <div>
            <div className="font-script text-3xl text-gold mb-2">the restaurant</div>
            <h2 className="font-display text-5xl font-light mb-6">A garden table, lit by string lights.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our open-air restaurant serves Indonesian and modern Asian
              cuisine. Tables sit between manicured hedges and warm columns of
              light. Lunch is bright and casual; dinner is composed and slow.
            </p>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-script text-3xl text-gold mb-2">à la carte</div>
            <h2 className="font-display text-5xl font-light">A signature menu.</h2>
            <p className="text-muted-foreground mt-3">Six selections from our chef — for guests visiting today.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map((m) => (
              <div key={m.name} className="bg-card rounded-sm overflow-hidden shadow-sm hover:shadow-luxe transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" loading="lazy" />
                </div>
                <div className="p-6">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">{m.cat}</div>
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-display text-2xl">{m.name}</h3>
                    <div className="font-display text-xl text-emerald-deep">Rp {m.price}</div>
                  </div>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pool */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:order-last"><img src={pool} alt="Pool" className="rounded-sm shadow-luxe" loading="lazy" /></div>
          <div>
            <Waves className="text-gold mb-2" />
            <div className="font-script text-3xl text-gold mb-2">the pool</div>
            <h2 className="font-display text-5xl font-light mb-6">A sanctuary in clear water.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Surrounded by tropical gardens, our pool is open daily. Sun
              loungers, umbrellas, towels and pool service included. Day passes
              welcome non-staying guests.
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-sm">
              <div className="p-6 rounded-sm bg-card border border-border text-center">
                <Sun className="mx-auto text-gold mb-2" size={20} />
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Weekday</div>
                <div className="font-display text-3xl my-2">Rp 20K</div>
                <div className="text-xs text-muted-foreground">Mon – Fri</div>
              </div>
              <div className="p-6 rounded-sm bg-gradient-luxe text-cream text-center shadow-luxe">
                <Waves className="mx-auto text-gold mb-2" size={20} />
                <div className="text-xs uppercase tracking-widest text-gold">Weekend</div>
                <div className="font-display text-3xl my-2 text-gradient-gold">Rp 30K</div>
                <div className="text-xs text-cream/60">Sat – Sun</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-deep text-cream">
              Plan your visit <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
