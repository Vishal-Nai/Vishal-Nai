import { m } from "motion/react"
import type { ComponentProps } from "react"

type RevealProps = ComponentProps<typeof m.div> & {
  delay?: number
}

/** Fades and slides content in when it scrolls into view. Runs once. */
export function Reveal({ delay = 0, ...props }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      {...props}
    />
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-gradient mb-3 text-sm font-semibold tracking-widest uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground mt-4 text-base text-pretty">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
