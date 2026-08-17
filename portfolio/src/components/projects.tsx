import { ArrowUpRight, FolderGit2 } from "lucide-react"

import { Reveal, SectionHeading } from "@/components/reveal"
import { SocialIcon } from "@/components/social-icon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { projects, socials } from "@/lib/data"

const githubProfile = socials.find((social) => social.icon === "github")

export function Projects() {
  return (
    <section id="projects" className="bg-muted/40 scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects I've built"
          description="A selection of open-source projects — from AI-powered platforms to community tools. Explore more on my GitHub."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.07}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub`}
                className="group block h-full outline-none"
              >
                <Card className="group-focus-visible:ring-ring/50 hover:border-brand-from/40 relative h-full overflow-hidden transition-all duration-300 group-focus-visible:ring-3 hover:-translate-y-1 hover:shadow-lg">
                  <div className="from-brand-from/10 to-brand-to/10 pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="from-brand-from/15 to-brand-to/15 text-brand-from flex size-10 items-center justify-center rounded-lg bg-gradient-to-br">
                        <FolderGit2 className="size-5" />
                      </div>
                      <ArrowUpRight className="text-muted-foreground size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <CardTitle className="mt-2 text-lg">
                      {project.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex h-full flex-col justify-between gap-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
          ))}
        </div>

        {githubProfile ? (
          <Reveal className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <a
                href={`${githubProfile.href}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name="github" />
                See all projects on GitHub
              </a>
            </Button>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
