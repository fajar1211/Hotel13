import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative h-[70vh] min-h-[480px] flex items-end overflow-hidden">
      <div className="absolute inset-0 animate-ken-burns">
        <img src={image} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/95 via-emerald-deep/50 to-transparent" />
      <div className="container mx-auto px-6 pb-20 relative text-cream animate-fade-up">
        {eyebrow && (
          <div className="font-script text-3xl text-gold mb-2">{eyebrow}</div>
        )}
        <h1 className="font-display text-5xl md:text-7xl font-light leading-[1.05] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-lg text-cream/85 max-w-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
