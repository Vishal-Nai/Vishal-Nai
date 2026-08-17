import type { ComponentProps, JSX } from "react"

import type { SocialIconName } from "@/lib/data"

type SvgProps = ComponentProps<"svg">

function BaseSvg(props: SvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
      {...props}
    />
  )
}

const icons: Record<SocialIconName, (props: SvgProps) => JSX.Element> = {
  github: (props) => (
    <BaseSvg {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.13v3.16c0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </BaseSvg>
  ),
  linkedin: (props) => (
    <BaseSvg {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </BaseSvg>
  ),
  x: (props) => (
    <BaseSvg {...props}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.63 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
    </BaseSvg>
  ),
  linktree: (props) => (
    <BaseSvg {...props}>
      <path d="M7.95 6.93 5.02 3.92l2.03-2.08 2.81 2.88V.5h2.94v4.22l2.81-2.88 2.03 2.08-2.93 3.01h4.13v2.93h-4.16l2.96 2.87-2.03 2.05L12 12.9l-3.61 3.88-2.03-2.05 2.96-2.87H5.16V8.93h-1.3V6.93h4.09Zm2.58 8.5h2.94v8.07h-2.94v-8.07Z" />
    </BaseSvg>
  ),
  stackoverflow: (props) => (
    <BaseSvg {...props}>
      <path d="M18.36 20.15v-5.8h1.93V22H2.93v-7.65h1.93v5.8h13.5ZM6.8 14.42l.4-1.9 9.46 1.99-.4 1.9-9.46-1.99Zm1.25-4.52.82-1.76 8.76 4.08-.82 1.76-8.76-4.08Zm2.43-4.3 1.24-1.48 7.42 6.18-1.24 1.49-7.42-6.19ZM15.27 1l5.76 7.74-1.55 1.16-5.76-7.75L15.27 1ZM6.59 18.22v-1.93h9.65v1.93H6.59Z" />
    </BaseSvg>
  ),
}

export function SocialIcon({
  name,
  ...props
}: SvgProps & { name: SocialIconName }) {
  const Icon = icons[name]
  return <Icon {...props} />
}
