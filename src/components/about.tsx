import { BadgeCheck } from "lucide-react"
import { useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { Reveal, SectionHeading } from "@/components/reveal"
import { Card, CardContent } from "@/components/ui/card"
import { differentiators, profile, stats } from "@/lib/data"

const COUNT_UP_DURATION_MS = 1400

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setCount(value)
      return
    }
    let frame: number
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNT_UP_DURATION_MS, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reducedMotion, value])

  return (
    <span ref={ref} className="text-gradient text-4xl font-bold tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About me"
          title="Engineering products, empowering developers"
        />

        <div className="grid items-start gap-10 lg:grid-cols-5">
          <Reveal className="space-y-5 lg:col-span-3">
            {profile.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="text-muted-foreground text-base leading-relaxed text-pretty sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.1}>
                <Card className="text-center lg:text-left">
                  <CardContent className="py-2">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                    <p className="text-muted-foreground mt-1 text-sm">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {differentiators.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="flex gap-3">
                <BadgeCheck
                  className="text-brand-from mt-0.5 size-5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
