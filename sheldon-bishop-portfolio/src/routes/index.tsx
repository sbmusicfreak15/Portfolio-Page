import { useEffect, useState, type MouseEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Download, ExternalLink, FileText } from "lucide-react";

import heroTechImg from "@/assets/hero-tech.jpg";
import { ProjectCaseStudyDialog } from "@/components/ProjectCaseStudyDialog";
import { Button } from "@/components/ui/button";
import { EXPERIENCES, PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type || "application/pdf" });
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (isTouch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (error) {
      if ((error as DOMException).name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sheldon Bishop — Product Management Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Sheldon Bishop, an aspiring product manager highlighting product experience, shipped case studies, and resume.",
      },
      { property: "og:title", content: "Sheldon Bishop — Product Management Portfolio" },
      {
        property: "og:description",
        content:
          "Portfolio of Sheldon Bishop, an aspiring product manager highlighting product experience, shipped case studies, and resume.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeBlob, setResumeBlob] = useState<Blob | null>(null);

  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumeHref)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (active && blob) setResumeBlob(blob);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleResumeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!resumeBlob) return;
    event.preventDefault();
    void deliverFile(resumeBlob, PROFILE.resumeFileName);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-hero-border bg-hero/90 text-hero-foreground backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="font-display text-base font-semibold tracking-tight">
            {PROFILE.name}
          </a>
          <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-7">
            <a
              href="#experience"
              className="text-sm text-hero-muted transition-colors hover:text-hero-foreground"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="text-sm text-hero-muted transition-colors hover:text-hero-foreground"
            >
              Projects
            </a>
            <Button variant="hero" size="sm" asChild className="hidden sm:inline-flex">
              <a
                href={PROFILE.resumeHref}
                download={PROFILE.resumeFileName}
                onClick={handleResumeClick}
              >
                <Download className="size-3.5" />
                Resume
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-hero text-hero-foreground">
          <img
            src={heroTechImg}
            alt=""
            width={1600}
            height={1024}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-hero via-hero/85 to-hero/30"
          />

          <div className="mx-auto flex min-h-[580px] max-w-6xl flex-col justify-between px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[660px]">
            <div className="max-w-3xl pt-4 sm:pt-8">
              <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">
                {PROFILE.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-4xl leading-[1.06] font-semibold tracking-tight sm:text-6xl lg:text-[4.25rem]">
                {PROFILE.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-hero-muted sm:text-lg">
                {PROFILE.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button variant="hero" size="lg" asChild>
                  <a
                    href={PROFILE.resumeHref}
                    download={PROFILE.resumeFileName}
                    onClick={handleResumeClick}
                  >
                    <Download className="size-4" />
                    Download resume
                  </a>
                </Button>
                <Button variant="heroOutline" size="lg" asChild>
                  <a href="#projects">
                    Explore projects
                    <ArrowDownRight className="size-4" />
                  </a>
                </Button>
              </div>
            </div>

            <dl className="mt-16 grid max-w-2xl grid-cols-1 gap-6 border-t border-hero-border pt-7 sm:grid-cols-3">
              {PROFILE.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-mono text-2xl font-medium tracking-tight text-hero-foreground sm:text-3xl">
                    {metric.value}
                  </dt>
                  <dd className="mt-1 text-sm text-hero-muted">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Experience &amp; Background
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Executive-level operations leadership combined with hands-on information systems,
              computer science, and cross-functional product execution.
            </p>
          </div>

          <ol className="mt-12 divide-y divide-border border-y border-border">
            {EXPERIENCES.map((item) => (
              <li
                key={item.id}
                className="grid gap-4 py-8 md:grid-cols-[240px_1fr] md:gap-10 md:py-10"
              >
                <div className="space-y-1">
                  <p className="font-mono text-xs tracking-wider text-muted-foreground">
                    {item.period}
                  </p>
                  <p className="font-display text-base font-semibold text-foreground">
                    {item.company}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                    {item.role}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.scope}</p>
                  <ul className="space-y-2 pt-1 text-sm leading-relaxed text-foreground">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="border-y border-border bg-surface tech-grid">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Selected Projects
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Product case studies structured around user problems, scoping tradeoffs, and
                measurable results.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      width={1280}
                      height={800}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs tracking-wider text-muted-foreground">
                      {project.meta}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-card-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-sm font-medium text-primary">
                      {project.impact}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                    <div className="mt-6 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        Read case study
                        <ArrowUpRight className="size-3.5" />
                      </Button>
                    </div>
                    {project.links?.length ? (
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target={link.kind === "site" ? "_blank" : "_self"}
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary transition-colors hover:text-foreground"
                          >
                            {link.kind === "site" ? (
                              <ExternalLink className="size-3" />
                            ) : (
                              <FileText className="size-3" />
                            )}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-hero text-hero-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Open to Product Management roles.
            </h2>
            <p className="mt-2 text-sm text-hero-muted">
              {PROFILE.location} ·{" "}
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-hero-foreground underline decoration-hero-border underline-offset-4 hover:decoration-signal"
              >
                {PROFILE.email}
              </a>
              {" · "}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-hero-foreground underline decoration-hero-border underline-offset-4 hover:decoration-signal"
              >
                LinkedIn
              </a>
            </p>
          </div>

          <Button variant="hero" size="lg" asChild>
            <a
              href={PROFILE.resumeHref}
              download={PROFILE.resumeFileName}
              onClick={handleResumeClick}
            >
              <Download className="size-4" />
              Download resume
            </a>
          </Button>
        </div>
      </footer>

      <ProjectCaseStudyDialog
        project={selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </div>
  );
}
