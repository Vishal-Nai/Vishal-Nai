import { Cloud, Code2, Sparkles, Users } from "lucide-react"
import type { JSX } from "react"

import { Reveal, SectionHeading } from "@/components/reveal"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { services, type ServiceIconName } from "@/lib/data"

const serviceIcons: Record<ServiceIconName, JSX.Element> = {
  sparkles: <Sparkles className="size-5" />,
  code: <Code2 className="size-5" />,
  cloud: <Cloud className="size-5" />,
  users: <Users className="size-5" />,
}

export function Services() {
  return (
    <section id="services" className="bg-muted/40 scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What I do"
          title="Services that move your product forward"
          description="From AI strategy to shipped features — I work with founders, product teams, and agencies as a hands-on engineering partner."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.08}>
              <Card className="group hover:border-brand-from/40 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardHeader>
                  <div className="from-brand-from/15 to-brand-to/15 text-brand-from mb-2 flex size-11 items-center justify-center rounded-lg bg-gradient-to-br transition-transform duration-300 group-hover:scale-110">
                    {serviceIcons[service.icon]}
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
