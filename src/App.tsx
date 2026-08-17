import { domAnimation, LazyMotion, MotionConfig } from "motion/react"

import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Skills } from "@/components/skills"

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SiteHeader />
        <main>
          <Hero />
          <About />
          <Experience />
          <Services />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <SiteFooter />
      </MotionConfig>
    </LazyMotion>
  )
}
