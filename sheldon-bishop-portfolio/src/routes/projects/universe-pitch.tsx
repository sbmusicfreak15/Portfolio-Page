import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PROJECTS, UNIVERSE_PITCH_DECK } from "@/data/portfolio";

const universeProject = PROJECTS.find((project) => project.id === "universe-sparthacks");
const liveSiteHref = universeProject?.links?.find((link) => link.kind === "site")?.href;

const pitchPages = Array.from({ length: UNIVERSE_PITCH_DECK.pageCount }, (_, index) => {
  const pageNumber = index + 1;
  return {
    pageNumber,
    src: `${UNIVERSE_PITCH_DECK.imageDirectory}/page-${String(pageNumber).padStart(2, "0")}.webp`,
  };
});

export const Route = createFileRoute("/projects/universe-pitch")({
  head: () => ({
    meta: [
      { title: "UniVerse Pitch Deck — Sheldon Bishop" },
      {
        name: "description",
        content:
          "View the ten-slide UniVerse SpartHacks pitch deck from Sheldon Bishop, including student research, product decisions, and the accessible campus navigation prototype.",
      },
      { property: "og:title", content: "UniVerse Pitch Deck — Sheldon Bishop" },
      {
        property: "og:description",
        content:
          "Explore the award-winning UniVerse campus navigation pitch deck directly in your browser.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UniversePitchPage,
});

function UniversePitchPage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-hero-border bg-hero text-hero-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-hero-foreground transition-colors hover:text-signal"
          >
            <ArrowLeft className="size-4" />
            Back to projects
          </Link>
          <p className="font-mono text-xs tracking-wider text-hero-muted">
            SJSU SPARTHACKS · 1ST PLACE
          </p>
        </div>
      </header>

      <main className="tech-grid">
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-primary uppercase">
                Hackathon presentation · {UNIVERSE_PITCH_DECK.pageCount} slides
              </p>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {UNIVERSE_PITCH_DECK.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                The research, product decisions, and accessible campus navigation prototype behind
                UniVerse.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a href={UNIVERSE_PITCH_DECK.pdfHref} download={UNIVERSE_PITCH_DECK.pdfFileName}>
                  <Download className="size-4" />
                  Download PDF
                </a>
              </Button>
              {liveSiteHref ? (
                <Button variant="outline" asChild>
                  <a href={liveSiteHref} target="_blank" rel="noreferrer">
                    <ExternalLink className="size-4" />
                    Open live site
                  </a>
                </Button>
              ) : null}
            </div>
          </div>

          <div className="space-y-6">
            {pitchPages.map((page) => (
              <figure
                key={page.pageNumber}
                className="overflow-hidden rounded-lg border border-border bg-card shadow-sm"
              >
                <img
                  src={page.src}
                  alt={`UniVerse pitch deck, slide ${page.pageNumber} of ${UNIVERSE_PITCH_DECK.pageCount}`}
                  width={1600}
                  height={900}
                  loading={page.pageNumber === 1 ? "eager" : "lazy"}
                  decoding="async"
                  className="block w-full"
                />
                <figcaption className="border-t border-border px-4 py-2 text-right font-mono text-xs text-muted-foreground">
                  {String(page.pageNumber).padStart(2, "0")} / {UNIVERSE_PITCH_DECK.pageCount}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
