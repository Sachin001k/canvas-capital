import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/research", label: "Research" },
  { to: "/impact", label: "Impact" },
  { to: "/about", label: "About" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // While the mobile menu is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const compact = scrolled || open;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Announcement strip — collapses once the page is scrolled */}
      <div
        className={`overflow-hidden transition-[max-height] duration-500 ${
          compact ? "max-h-0" : "max-h-12"
        }`}
        style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
      >
        <div className="mx-auto max-w-[1500px] px-6 md:px-10 h-9 flex items-center justify-center gap-3 text-[11px] sm:text-xs tracking-wide">
          <span className="truncate">
            <span style={{ color: "var(--gold)" }}>{site.donationShare}</span> of every sale funds
            girls&rsquo; education
            <span className="hidden sm:inline"> through {site.ngo}</span>
          </span>
          <span className="hidden sm:inline">
            <Link
              to="/impact"
              className="story-link whitespace-nowrap"
              style={{ color: "var(--gold)" }}
            >
              See the impact →
            </Link>
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-500 border-b ${
          compact
            ? "bg-background/95 backdrop-blur-md border-border shadow-[0_6px_24px_-12px_rgba(0,0,0,0.18)]"
            : "bg-background/80 backdrop-blur-sm border-border/60"
        }`}
      >
        <div
          className={`mx-auto max-w-[1500px] px-6 md:px-10 flex items-center justify-between transition-[height] duration-500 ${
            compact ? "h-16" : "h-20"
          }`}
        >
          <Link
            to="/"
            className="font-[family-name:var(--font-display)] italic text-2xl leading-none"
            aria-label="My Canvas Dreams — home"
          >
            My Canvas Dreams
          </Link>

          <nav aria-label="Main" className="hidden md:flex items-center gap-1 lg:gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-3.5 py-2 rounded-full text-[13px] tracking-wide text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
                activeProps={{
                  className: "!text-[var(--forest)] bg-[var(--forest-tint)] font-medium",
                  "aria-current": "page",
                }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 text-[13px] tracking-wide px-5 py-2.5 rounded-full text-[var(--cream)] bg-[var(--forest)] hover:bg-[var(--forest-deep)] transition-colors duration-500"
              activeProps={{ className: "ring-2 ring-[var(--gold)] ring-offset-2" }}
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden -mr-2 p-2 flex flex-col gap-1.5"
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`block w-7 h-px bg-foreground transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block w-7 h-px bg-foreground transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-7 h-px bg-foreground transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden h-[calc(100svh-4rem)] overflow-y-auto bg-background"
        >
          <nav aria-label="Main" className="flex flex-col px-6 py-10 gap-6">
            {[...links, { to: "/contact", label: "Contact" } as const].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-4xl font-[family-name:var(--font-display)] text-foreground/60"
                activeProps={{
                  className: "!text-[var(--forest)] italic",
                  "aria-current": "page",
                }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <p
            className="mx-6 mt-4 p-5 text-sm leading-relaxed"
            style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
          >
            <span style={{ color: "var(--gold)" }}>{site.donationShare}</span> of every sale funds
            girls&rsquo; education through {site.ngo}.
          </p>
        </div>
      )}
    </header>
  );
}
