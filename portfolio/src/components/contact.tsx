import { Copy, CopyCheck, Mail } from "lucide-react"
import { useEffect, useState } from "react"

import { Reveal, SectionHeading } from "@/components/reveal"
import { SocialIcon } from "@/components/social-icon"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { profile, socials } from "@/lib/data"

const COPIED_RESET_MS = 2000

export function Contact() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), COPIED_RESET_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const copyEmail = () => {
    // Legacy path for browsers where the async Clipboard API is
    // unavailable or blocked by permissions.
    const fallbackCopy = () => {
      const textarea = document.createElement("textarea")
      textarea.value = profile.email
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      textarea.remove()
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).catch(fallbackCopy)
    } else {
      fallbackCopy()
    }
    // Update feedback synchronously so the UI never stalls on a
    // pending clipboard permission prompt.
    setCopied(true)
  }

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden py-24">
      <div
        className="absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-brand-from/15 animate-aurora-2 absolute -bottom-24 left-1/3 size-96 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great together"
          description="Have a project in mind, need an AI consultant, or want to collaborate on something? My inbox is always open."
        />

        <Reveal>
          <Card>
            <CardContent className="flex flex-col items-center gap-6 py-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" className="px-5">
                  <a href={`mailto:${profile.email}`}>
                    <Mail />
                    {profile.email}
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={copyEmail}
                  aria-live="polite"
                >
                  {copied ? <CopyCheck /> : <Copy />}
                  {copied ? "Copied!" : "Copy email"}
                </Button>
              </div>

              <div className="flex items-center gap-2">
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
              </div>

              <p className="text-muted-foreground text-sm">
                Based in {profile.location} · Working with clients worldwide
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
