'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/#greens', label: 'The greens' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/benefits', label: 'Benefits' },
  { href: '/cafe', label: 'Café & bulk' },
  { href: '/#our-story', label: 'Our story' },
  { href: '/#faq', label: 'FAQs' },
]

const orderHref = whatsappLink(WHATSAPP_MESSAGES.order)

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-24 sm:px-6 lg:px-10">
          <a
            href="/"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-2xl"
            aria-label="MM Greens — home"
          >
            <Image
              src="/images/mm-greens-logo.webp"
              alt="MM Greens — Moondrop Microgreens"
              width={480}
              height={380}
              priority
              className="h-16 w-auto sm:h-20"
            />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-forest/75 transition-colors hover:text-leaf"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={orderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-2 rounded-full bg-sun px-5 text-sm font-bold text-forest transition-colors hover:bg-sun/85 sm:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-forest transition-colors hover:bg-mint lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-40 flex flex-col overflow-y-auto bg-background px-5 pb-8 pt-4 sm:top-24 lg:hidden',
          open ? 'flex' : 'hidden',
        )}
      >
        <nav aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-border py-5 font-display text-3xl font-bold tracking-[-0.02em] text-forest"
            >
              {link.label}
              <ArrowUpRight className="size-5 text-leaf" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3 pt-10">
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-6 text-base font-bold text-forest"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Order on WhatsApp
          </a>
          <p className="text-center text-sm text-muted-foreground">
            Ujwal Nagar, Belagavi · 590001
          </p>
        </div>
      </div>
    </>
  )
}
