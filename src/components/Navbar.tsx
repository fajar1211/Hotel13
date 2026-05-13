import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/rooms", label: "Rooms" },
  { to: "/romantic", label: "Romantic" },
  { to: "/wedding-meeting", label: "Wedding & Meeting" },
  { to: "/restaurant-pool", label: "Restaurant & Pool" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo} alt="Kurraya Hills" width={40} height={40} className="h-10 w-10 object-contain" />
          <div className="leading-tight">
            <div className={`font-display text-xl font-semibold tracking-wide ${scrolled ? "text-foreground" : "text-cream drop-shadow"}`}>
              Kurraya Hills
            </div>
            <div className={`text-[10px] tracking-[0.3em] uppercase ${scrolled ? "text-muted-foreground" : "text-gold-soft/90"}`}>
              Singkawang · Est. 2026
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-4 py-2 text-sm tracking-wide transition-colors ${
                  scrolled ? "text-foreground/80 hover:text-foreground" : "text-cream/90 hover:text-cream"
                }`}
              >
                {l.label}
                <span
                  className={`absolute left-4 right-4 -bottom-0.5 h-px bg-gradient-gold transition-transform origin-left ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="ml-4 px-5 py-2.5 rounded-full bg-gradient-gold text-emerald-deep text-sm font-medium shadow-gold hover:scale-105 transition-transform"
          >
            Book Now
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-md ${scrolled ? "text-foreground" : "text-cream"}`}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-xl border-b border-border animate-fade-up">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="py-3 px-2 text-base border-b border-border/40 last:border-0">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
