import { profile } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="border-border/60 border-t py-8">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-sm sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>
          Built with React, Tailwind CSS & <span aria-hidden="true">☕</span>
          <span className="sr-only">coffee</span>
        </p>
      </div>
    </footer>
  )
}
