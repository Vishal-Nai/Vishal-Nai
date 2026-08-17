import { Reveal, SectionHeading } from "@/components/reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { marqueeSkills, skillGroups } from "@/lib/data"

function SkillsMarquee() {
  return (
    <div
      className="group relative mb-14 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div className="animate-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
        {/* Duplicated list creates the seamless loop */}
        {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
          <Badge
            key={`${skill}-${index}`}
            variant="outline"
            aria-hidden={index >= marqueeSkills.length}
            className="px-4 py-2 text-sm font-medium"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="bg-muted/40 scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="A toolbox built over 8+ years"
          description="Modern JavaScript across the whole stack, with a deep focus on GenAI and cloud-native delivery."
        />

        <Reveal>
          <SkillsMarquee />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06}>
              <Card className="hover:border-brand-to/40 h-full transition-colors duration-300">
                <CardContent>
                  <h3 className="mb-3 font-semibold">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
