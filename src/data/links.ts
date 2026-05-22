export type DocsLink = {
  href: string
  label: string
  icon: 'vite' | 'react'
}

export type SocialLink = {
  href: string
  label: string
  iconId: string
}

export const docsLinks: DocsLink[] = [
  {
    href: 'https://vite.dev/',
    label: 'Explore Vite',
    icon: 'vite',
  },
  {
    href: 'https://react.dev/',
    label: 'Learn more',
    icon: 'react',
  },
]

export const socialLinks: SocialLink[] = [
  {
    href: 'https://github.com/vitejs/vite',
    label: 'GitHub',
    iconId: 'github-icon',
  },
  {
    href: 'https://chat.vite.dev/',
    label: 'Discord',
    iconId: 'discord-icon',
  },
  {
    href: 'https://x.com/vite_js',
    label: 'X.com',
    iconId: 'x-icon',
  },
  {
    href: 'https://bsky.app/profile/vite.dev',
    label: 'Bluesky',
    iconId: 'bluesky-icon',
  },
]
