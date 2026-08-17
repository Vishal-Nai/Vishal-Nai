import { ArrowDown, MapPin, Sparkles } from "lucide-react"
import { AnimatePresence, m } from "motion/react"
import { useEffect, useState } from "react"

import { SocialIcon } from "@/components/social-icon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { profile, socials } from "@/lib/data"

const ROLE_INTERVAL_MS = 2600

function RoleRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % profile.roles.length),
      ROLE_INTERVAL_MS
    )
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* Invisible longest role reserves width to avoid layout shift */}
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {profile.roles.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={profile.roles[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap"
        >
          {profile.roles[index]}
        </m.span>
      </AnimatePresence>
    </span>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Decorative background: grid + aurora blobs */}
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-brand-from/25 animate-aurora-1 absolute -top-32 left-1/4 size-96 rounded-full blur-3xl" />
        <div className="bg-brand-to/20 animate-aurora-2 absolute top-24 right-1/5 size-80 rounded-full blur-3xl" />
      </div>

      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:px-6"
      >
        <m.div variants={itemVariants}>
          <div className="relative mx-auto mb-8 size-28 sm:size-32">
            <div className="from-brand-from to-brand-to absolute -inset-1 rounded-full bg-gradient-to-r opacity-75 blur-sm" />
            <img
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={128}
              height={128}
              fetchPriority="high"
              className="border-background relative size-full rounded-full border-4 object-cover"
            />
          </div>
        </m.div>

        <m.div variants={itemVariants}>
          <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1.5">
            <Sparkles className="text-brand-from size-3.5" />
            {profile.availability}
          </Badge>
        </m.div>

        <m.h1
          variants={itemVariants}
          className="text-4xl font-bold tracking-tight text-balance sm:text-6xl"
        >
          Hi, I'm {profile.name}
        </m.h1>

        <m.p
          variants={itemVariants}
          className="mt-4 text-2xl font-semibold sm:text-3xl"
        >
          <RoleRotator />
        </m.p>

        <m.p
          variants={itemVariants}
          className="text-muted-foreground mt-6 max-w-xl text-base text-pretty sm:text-lg"
        >
          {profile.tagline}
        </m.p>

        <m.p
          variants={itemVariants}
          className="text-muted-foreground mt-3 flex items-center gap-1.5 text-sm"
        >
          <MapPin className="size-4" aria-hidden="true" />
          {profile.location}
        </m.p>

        <m.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button asChild size="lg" className="px-5">
            <a href="#contact">Let's work together</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="px-5">
            <a href="#projects">View my work</a>
          </Button>
        </m.div>

        <m.div
          variants={itemVariants}
          className="mt-8 flex items-center gap-2"
        >
          {socials.map((social) => (
            <Button
              key={social.label}
              asChild
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon name={social.icon} />
              </a>
            </Button>
          ))}
        </m.div>

        <m.a
          variants={itemVariants}
          href="#about"
          aria-label="Scroll to about section"
          className="text-muted-foreground hover:text-foreground absolute bottom-8 transition-colors"
        >
          <m.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block"
          >
            <ArrowDown className="size-5" />
          </m.span>
        </m.a>
      </m.div>
    </section>
  )
}
