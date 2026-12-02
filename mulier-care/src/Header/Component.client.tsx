'use client'

import Link from 'next/link'
import Image from 'next/image'

import type { Header, SiteSetting } from '@/payload-types'
import { HeaderNav } from './Nav'
import { HeaderShell } from './HeaderShell'

export type HeaderLayoutProps = {
  data: Header
  siteName: SiteSetting['siteName']
  logo: SiteSetting['logo']
}

function MobileHeader({ data }: HeaderLayoutProps) {
  return (
    <div
      className="
        mx-auto flex min-h-20 max-w-7xl
        items-center justify-between gap-6
        px-6 lg:px-12
      "
    >
      <Link href="/" className="shrink-0 font-heading text-3xl font-semibold">
        Mulier Care
      </Link>

      <HeaderNav data={data} />
    </div>
  )
}

function DesktopHeader({ data, siteName, logo }: HeaderLayoutProps) {
  const page = data.featuredPage
  const featuredPage =
    page && typeof page === 'object' && page.slug && page.title
      ? { href: page.slug === 'home' ? '/' : `/${encodeURIComponent(page.slug)}`, label: page.title }
      : null

  return (
    <div
      className="
        mx-auto grid h-24 max-w-7xl
        grid-cols-[1fr_auto_1fr] items-center gap-6
        px-6 py-4 lg:px-12
      "
    >
      {/* Logo + Site Title Left */}
      <div className="flex items-center gap-3 justify-self-start">
        {logo && typeof logo === 'object' && logo.url && (
          <div className="relative size-16 shrink-0">
            <Image src={logo.url} alt="" fill sizes="64px" className="object-contain" />
          </div>
        )}

        <span className="relative top-1 font-heading text-3xl font-semibold">{siteName}</span>
      </div>

      <HeaderNav data={data} />

      {featuredPage && (
        <Link
          href={featuredPage.href}
          className="featured-nav-link inline-flex min-w-0 max-w-full items-center
            justify-self-end gap-3 rounded-sm font-body text-lg font-semibold text-accent
            focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          <span className="featured-nav-label relative min-w-0">
            <span className="block truncate">{featuredPage.label}</span>
          </span>

          <span className="featured-nav-heart-timer inline-flex shrink-0">
            <Image
              src="/icons/heart.svg"
              alt=""
              width={48}
              height={48}
              className="featured-nav-heart"
            />
          </span>
        </Link>
      )}
    </div>
  )
}

export function HeaderClient(props: HeaderLayoutProps) {
  return (
    <HeaderShell>
      <div className="lg:hidden">
        <MobileHeader {...props} />
      </div>

      <div className="hidden lg:block">
        <DesktopHeader {...props} />
      </div>
    </HeaderShell>
  )
}
