import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PROJECTS, UNIVERSE_PITCH_DECK } from "@/data/portfolio";

const universe = PROJECTS.find((project) => project.id === "universe-sparthacks");

describe("UniVerse hackathon project links", () => {
  it("exposes the live site and the web pitch deck to visitors", () => {
    expect(universe?.links).toEqual([
      { label: "Live site", href: "https://universe-vercel-delta.vercel.app/", kind: "site" },
      {
        label: "Pitch deck",
        href: "/projects/universe-pitch",
        kind: "deck",
      },
    ]);
  });

  it("keeps the original ten-page pitch deck available as a download", () => {
    expect(UNIVERSE_PITCH_DECK.pageCount).toBe(10);
    expect(UNIVERSE_PITCH_DECK.pdfHref).toBe("/downloads/universe-pitch-ruby-red.pdf");
    expect(
      existsSync(
        path.resolve(process.cwd(), "public", UNIVERSE_PITCH_DECK.pdfHref.replace(/^\//, "")),
      ),
    ).toBe(true);
  });

  it("provides a web image for every pitch-deck slide", () => {
    for (let pageNumber = 1; pageNumber <= UNIVERSE_PITCH_DECK.pageCount; pageNumber += 1) {
      const imagePath = `${UNIVERSE_PITCH_DECK.imageDirectory}/page-${String(pageNumber).padStart(2, "0")}.webp`;
      expect(
        existsSync(path.resolve(process.cwd(), "public", imagePath.replace(/^\//, ""))),
        `Missing pitch-deck slide ${pageNumber}`,
      ).toBe(true);
    }
  });
});
