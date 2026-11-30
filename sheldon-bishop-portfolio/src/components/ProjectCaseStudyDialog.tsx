import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCaseStudyDialogProps {
  project: ProjectItem | null;
  onOpenChange: (open: boolean) => void;
}

export function ProjectCaseStudyDialog({ project, onOpenChange }: ProjectCaseStudyDialogProps) {
  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto p-0">
        {project ? (
          <div>
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1280}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              <DialogHeader className="space-y-2 text-left">
                <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  {project.meta} · {project.role}
                </p>
                <DialogTitle className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  {project.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="border-y border-border py-3">
                <p className="font-mono text-sm font-medium text-primary">
                  Key outcome: {project.impact}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    01 / Problem
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">{project.problem}</p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    02 / Discovery
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">{project.discovery}</p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    03 / Solution &amp; Tradeoffs
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">{project.solution}</p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    04 / Outcome
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">{project.outcome}</p>
                </div>
              </div>

              {project.links?.length ? (
                <div className="space-y-3 border-t border-border pt-5">
                  <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    05 / See it
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <Button
                        key={link.href}
                        variant={link.kind === "site" ? "default" : "outline"}
                        size="sm"
                        asChild
                      >
                        <a
                          href={link.href}
                          target={link.kind === "site" ? "_blank" : "_self"}
                          rel="noreferrer"
                        >
                          {link.kind === "site" ? (
                            <ExternalLink className="size-3.5" />
                          ) : (
                            <FileText className="size-3.5" />
                          )}
                          {link.label}
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}