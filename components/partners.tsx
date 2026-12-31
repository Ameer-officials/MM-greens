import Image from 'next/image'
import { ArrowUpRight, Handshake } from 'lucide-react'
import { MAX_PARTNERS, partners, placeholderPartners, type Partner } from '@/lib/partners'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

function PartnerCard({ partner }: { partner: Partner }) {
  const href = partner.href?.trim()
  const hasLink = Boolean(href) && href !== '#'
  const initials = partner.name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-[1.75rem] border border-forest/10 bg-card p-5 text-forest shadow-[0_18px_42px_-32px_rgba(18,53,31,0.5)] transition-colors focus-within:border-leaf sm:p-6',
        hasLink && 'hover:border-leaf',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sun font-display text-base font-extrabold text-forest">
          {partner.logo ? (
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={96}
              height={96}
              className="size-full object-cover"
            />
          ) : (
            initials
          )}
        </span>
        <span className="rounded-full border border-forest/15 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Sponsored
        </span>
      </div>

      <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-leaf">
        {partner.category}
      </p>
      <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-forest">
        {partner.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{partner.offer}</p>

      {hasLink ? (
        <a
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-forest after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:text-leaf"
        >
          {partner.ctaLabel ?? 'Visit partner'}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      ) : (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-muted-foreground">
          {partner.ctaLabel ?? 'Visit partner'}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </article>
  )
}

export function Partners() {
  const isPreview = partners.length === 0 && process.env.NODE_ENV === 'development'
  const visible = (isPreview ? placeholderPartners : partners).slice(0, MAX_PARTNERS)

  if (visible.length === 0) return null

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="scroll-mt-24 border-y border-border bg-mint py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              <Handshake className="size-4" aria-hidden="true" />
              Local partners
            </p>
            <h2
              id="partners-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-balance text-forest sm:text-4xl"
            >
              Belagavi businesses we like.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Clearly labelled paid spots for local businesses — no ad networks, no
            tracking.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {visible.map((partner) => (
            <li key={partner.name} className="min-h-56">
              <PartnerCard partner={partner} />
            </li>
          ))}
        </ul>

        {isPreview ? (
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Sample preview only. Add real partners in lib/partners.ts — this
            section stays hidden on the live site until at least one partner is
            listed.
          </p>
        ) : visible.length < MAX_PARTNERS ? (
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.partner)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-leaf underline underline-offset-4 transition-colors hover:text-forest"
          >
            Have a local business? Ask about the open partner slot
          </a>
        ) : null}
      </div>
    </section>
  )
}
