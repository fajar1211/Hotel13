import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHero } from "@/components/Layout";
import aerial from "@/assets/aerial-resort.jpg";
import twilight from "@/assets/resort-twilight.jpg";
import sign from "@/assets/hero-sign.jpg";
import { Award, Leaf, Mountain, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kurraya Hills Singkawang" },
      { name: "description", content: "The story behind Kurraya Hills, an ultra-premium estate in the bright hills of Singkawang." },
      { property: "og:title", content: "About Kurraya Hills" },
      { property: "og:description", content: "The story behind our 2026 mountain estate in Singkawang." },
      { property: "og:image", content: aerial },
    ],
  }),
  component: AboutPage,
});

const values = [
  { Icon: Mountain, title: "Of the Land", text: "Built into the hillside, oriented to the morning sun and the western mountain ridge." },
  { Icon: Leaf, title: "Quietly Considered", text: "Local woods, hand-finished stone, soft cottons. Materials that age with grace." },
  { Icon: Award, title: "Service in Whispers", text: "Hospitality you feel before you notice — anticipated, never performed." },
  { Icon: Sparkles, title: "A 2026 Sensibility", text: "Designed for a new generation of travellers who choose presence over noise." },
];

function AboutPage() {
  return (
    <Layout>
      <PageHero image={aerial} eyebrow="our story" title="A retreat composed in three movements." subtitle="Mountain. Water. Light. The architecture of Kurraya Hills follows the rhythm of the land it was built into." />

      <section className="py-24 container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img src={sign} alt="" className="rounded-sm shadow-luxe" loading="lazy" />
          </div>
          <div className="md:col-span-7">
            <div className="font-script text-3xl text-gold mb-2">est. 2026</div>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-6">A new chapter for Singkawang.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Kurraya Hills opens its gates in 2026 as a quiet answer to a louder
              kind of luxury. Forty suites, two restaurants, an open-air wedding
              pavilion, and a private pool sanctuary — all set into the bright
              hills above the city.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our name comes from the Kurraya tree — local, slow-growing, and
              fragrant in the early evening. It is a name we hope to live up to.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="font-script text-3xl text-gold mb-2">our values</div>
            <h2 className="font-display text-5xl font-light">Four ideas, kept close.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card p-8 rounded-sm shadow-sm hover:shadow-luxe transition-all hover:-translate-y-1">
                <v.Icon className="text-gold mb-4" />
                <h3 className="font-display text-2xl mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0"><img src={twilight} alt="" className="w-full h-full object-cover" loading="lazy" /></div>
        <div className="absolute inset-0 bg-emerald-deep/70" />
        <div className="container mx-auto px-6 relative text-center text-cream">
          <h2 className="font-display text-4xl md:text-6xl font-light max-w-3xl mx-auto leading-tight">
            "We did not build a hotel. We arranged a <span className="italic text-gradient-gold">place</span>."
          </h2>
        </div>
      </section>
    </Layout>
  );
}
