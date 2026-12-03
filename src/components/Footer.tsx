import { Link } from "@tanstack/react-router";
import { ExternalLink } from "@/components/ExternalLink";
import { site, whatsappLink } from "@/data/site";

const index = [
  { to: "/work", label: "Work" },
  { to: "/research", label: "Research" },
  { to: "/impact", label: "Impact" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer
      className="mt-32 relative"
      style={{ background: "var(--forest-deep)", color: "var(--cream)" }}
    >
      {/* Thin gold rule along the top edge */}
      <div className="h-px w-full" style={{ background: "var(--gold)", opacity: 0.6 }} />

      <div className="mx-auto max-w-[1500px] px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col gap-12">
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <p className="md:col-span-8 display-lg max-w-4xl">
              Let&rsquo;s make{" "}
              <span className="italic-serif" style={{ color: "var(--gold)" }}>
                something
              </span>{" "}
              that matters.
            </p>
            <div className="md:col-span-4 md:justify-self-end flex flex-wrap gap-3">
              <Link
                to="/work"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full text-sm transition-opacity duration-500 hover:opacity-90"
                style={{ background: "var(--gold)", color: "var(--forest-deep)" }}
              >
                View the gallery
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3.5 rounded-full text-sm border border-[var(--cream)]/40 hover:border-[var(--cream)] hover:bg-[var(--cream)]/10 transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 pt-12 border-t border-[var(--cream)]/15">
            <div className="md:col-span-2 max-w-sm">
              <p className="font-[family-name:var(--font-display)] italic text-3xl">{site.name}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--cream)]/70">
                Original paintings by {site.artist}, {site.city.split(",")[0]}.{" "}
                <span style={{ color: "var(--gold)" }}>{site.donationShare}</span> of every sale
                funds the education of underprivileged girls through {site.ngo}.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 text-sm">
              <span className="footer-eyebrow mb-2">Index</span>
              {index.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="story-link w-fit text-[var(--cream)]/85 hover:text-[var(--cream)]"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 text-sm">
              <span className="footer-eyebrow mb-2">Elsewhere</span>
              <ExternalLink
                href={site.links.instagram}
                className="story-link w-fit text-[var(--cream)]/85 hover:text-[var(--cream)]"
              >
                Instagram {site.links.instagramHandle}
              </ExternalLink>
              <ExternalLink
                href={whatsappLink("Hi Ayontika! I found your website and wanted to say hello.")}
                className="story-link w-fit text-[var(--cream)]/85 hover:text-[var(--cream)]"
              >
                WhatsApp
              </ExternalLink>
              <ExternalLink
                href={`mailto:${site.email}`}
                className="story-link w-fit text-[var(--cream)]/85 hover:text-[var(--cream)]"
              >
                Email
              </ExternalLink>
              <ExternalLink
                href={site.links.sevaSahayog}
                className="story-link w-fit text-[var(--cream)]/85 hover:text-[var(--cream)]"
              >
                {site.ngo}
              </ExternalLink>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-10 border-t border-[var(--cream)]/15">
            <p className="display-md leading-none">Mumbai, IN</p>
            <p className="text-xs text-[var(--cream)]/60">
              © {new Date().getFullYear()} {site.artist}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
