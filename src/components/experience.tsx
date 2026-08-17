import { Briefcase } from "lucide-react"

import { Reveal, SectionHeading } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { experience } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Experience() {
  return (
    <section id="experience" className="bg-muted/40 scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="My journey"
          title="Where I've worked"
          description="From building live-streaming platforms to leading engineering teams to championing AI-assisted development."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical timeline line */}
          <div
            className="from-brand-from to-brand-to absolute top-1 bottom-1 left-[19px] w-px bg-gradient-to-b opacity-40"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {experience.map((job, index) => (
              <li key={`${job.company}-${job.role}`}>
                <Reveal delay={index * 0.08} className="relative pl-14">
                  <span
                    className={cn(
                      "border-background absolute top-1 left-0 flex size-10 items-center justify-center rounded-full border-4",
                      job.current
                        ? "from-brand-from to-brand-to bg-gradient-to-br text-white"
                        : "bg-muted text-muted-foreground"
                    )}
                    aria-hidden="true"
                  >
                    <Briefcase className="size-4" />
                  </span>

                  <Card
                    className={cn(
                      "transition-colors duration-300",
                      job.current && "border-brand-from/30"
                    )}
                  >
                    <CardContent>
                      <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-semibold">{job.role}</h3>
                        <Badge
                          variant={job.current ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {job.period}
                        </Badge>
                      </div>
                      <p className="text-gradient mb-2 text-sm font-semibold">
                        {job.company}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {job.description}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
