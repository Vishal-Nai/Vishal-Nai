import { SocialIcon } from "@/components/social-icon"
import { profile } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="border-border/60 border-t py-8">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <a
          href="https://cursor.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
        >
          Built with
          <SocialIcon name="cursor" aria-hidden="true" />
          <span className="font-medium">Cursor</span>
        </a>
      </div>
    </footer>
  )
}
