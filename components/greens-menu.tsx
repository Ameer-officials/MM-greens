'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import Image from 'next/image'
import { OrderLocationToggle } from '@/components/order-location'
import { useOrderLocation } from '@/components/use-order-location'
import {
  ArrowDown,
  Check,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  Sprout,
  X,
} from 'lucide-react'
import {
  buildOrderMessage,
  cartCount,
  cartDiscount,
  cartDiscountPercent,
  cartSubtotal,
  cartTotal,
  categories,
  categoryLabels,
  getPack,
  greens,
  MAX_QTY,
  nextBulkTier,
  packs,
  quickOrderMessage,
  rupees,
  type CartEntry,
  type GreenCategory,
  type PackId,
} from '@/lib/greens'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type Filter = 'all' | GreenCategory

export function GreensMenu() {
  const [filter, setFilter] = useState<Filter>('all')
  const [cart, setCart] = useState<CartEntry[]>([])
  const [boxInView, setBoxInView] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = boxRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setBoxInView(entry.isIntersecting)
      },
      { threshold: 0.08, rootMargin: '-72px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const visibleGreens =
    filter === 'all' ? greens : greens.filter((green) => green.category === filter)
  const count = cartCount(cart)
  const subtotal = cartSubtotal(cart)
  const discountPercent = cartDiscountPercent(cart)
  const discount = cartDiscount(cart)
  const total = cartTotal(cart)
  const nextTier = nextBulkTier(count)
  const packsToNextTier = nextTier ? nextTier.minPacks - count : 0
  const {
    enabled: shareLocation,
    status: locationStatus,
    location: orderLocation,
    attachedLocation,
    toggle: toggleLocation,
    resolveLocation,
  } = useOrderLocation(count > 0)
  const orderHref = whatsappLink(
    count > 0
      ? buildOrderMessage(cart, attachedLocation)
      : WHATSAPP_MESSAGES.order,
  )
  const showBar = count > 0 && !boxInView

  async function handleOrderClick(event: MouseEvent<HTMLAnchorElement>) {
    if (count === 0 || !shareLocation || locationStatus !== 'locating') return
    event.preventDefault()
    const resolved = await resolveLocation(4_000)
    const url = whatsappLink(buildOrderMessage(cart, resolved))
    const popup = window.open(url, '_blank')
    if (popup) {
      popup.opener = null
    } else {
      window.location.assign(url)
    }
  }

  function addToBox(id: string) {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === id)
      if (existing) {
        if (existing.qty >= MAX_QTY) return previous
        return previous.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...previous, { id, pack: '60g', qty: 1 }]
    })
  }

  function updatePack(id: string, pack: PackId) {
    setCart((previous) =>
      previous.map((item) => (item.id === id ? { ...item, pack } : item)),
    )
  }

  function changeQty(id: string, delta: number) {
    setCart((previous) =>
      previous.flatMap((item) => {
        if (item.id !== id) return [item]
        const qty = Math.min(MAX_QTY, item.qty + delta)
        return qty <= 0 ? [] : [{ ...item, qty }]
      }),
    )
  }

  function removeFromBox(id: string) {
    setCart((previous) => previous.filter((item) => item.id !== id))
  }

  return (
    <section id="greens" className="scroll-mt-24 bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              The greens menu
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance sm:text-5xl xl:text-6xl">
              Ten little greens. One happy plate.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:pb-1">
            All ten are grown from organic seeds and priced alike. Add your
            favourites to the box, pick a pack size for each, and send the whole
            order on WhatsApp.
          </p>
        </div>

        <div
          className="mt-9 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter greens by flavour"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
              className={cn(
                'h-10 rounded-full border px-4 text-sm font-semibold transition-colors',
                filter === category.id
                  ? 'border-forest bg-forest text-milk'
                  : 'border-border bg-card text-forest hover:border-leaf hover:bg-mint',
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-5">
              {visibleGreens.map((green) => {
                const inBox = cart.find((item) => item.id === green.id)
                return (
                  <article
                    key={green.id}
                    className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-3 shadow-[0_20px_50px_-38px_rgba(18,53,31,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[0_28px_60px_-36px_rgba(18,53,31,0.5)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-mint">
                      <Image
                        src={green.image}
                        alt={`Fresh ${green.name} microgreens`}
                        fill
                        sizes="(min-width: 1280px) 32vw, (min-width: 1024px) 52vw, (min-width: 640px) 44vw, 92vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-milk/90 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest backdrop-blur-sm">
                        {categoryLabels[green.category]}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-forest">
                          {green.name}
                        </h3>
                        <p className="shrink-0 rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-forest">
                          from {rupees(packs[0].price)}
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-leaf">
                        {green.tagline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {green.description}
                      </p>

                      <p className="mt-4 text-sm text-muted-foreground">
                        <span className="font-bold uppercase tracking-[0.1em] text-forest/70">
                          Great in
                        </span>{' '}
                        <span className="font-medium text-forest/80">
                          {green.bestWith.join(' · ')}
                        </span>
                      </p>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToBox(green.id)}
                          disabled={inBox ? inBox.qty >= MAX_QTY : false}
                          aria-label={
                            inBox
                              ? `Add another pack of ${green.name} to your box`
                              : `Add ${green.name} to your box`
                          }
                          className={cn(
                            'inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60',
                            inBox
                              ? 'border border-leaf/25 bg-mint text-forest hover:bg-mint/70'
                              : 'bg-forest text-milk hover:bg-leaf',
                          )}
                        >
                          {inBox ? (
                            <Check className="size-4" aria-hidden="true" />
                          ) : (
                            <Plus className="size-4" aria-hidden="true" />
                          )}
                          {inBox
                            ? `In box · ${inBox.qty} — add more`
                            : 'Add to box'}
                        </button>
                        <a
                          href={whatsappLink(quickOrderMessage(green))}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Order ${green.name} on WhatsApp`}
                          title="Quick WhatsApp order"
                          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-forest transition-colors hover:border-leaf hover:bg-mint"
                        >
                          <MessageCircle className="size-5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Looking for something not on the list? We sometimes grow seasonal
              extras —{' '}
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.extras)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-leaf underline underline-offset-4 transition-colors hover:text-forest"
              >
                ask us on WhatsApp
              </a>
              .
            </p>
          </div>

          <aside
            id="order-box"
            aria-label="Your box"
            className="scroll-mt-24 lg:sticky lg:top-24"
          >
            <div
              ref={boxRef}
              className="overflow-hidden rounded-[2rem] bg-forest text-milk shadow-[0_30px_70px_-36px_rgba(12,38,23,0.7)] lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col"
            >
              <div className="shrink-0 px-5 pt-4 sm:px-6 sm:pt-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sun text-forest">
                      <Sprout className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-2xl font-bold leading-none tracking-[-0.02em]">
                        Your box
                      </p>
                      <p
                        className="mt-1.5 text-xs text-milk/60"
                        aria-live="polite"
                      >
                        {count === 0
                          ? 'Nothing in here yet'
                          : `${count} ${count === 1 ? 'pack' : 'packs'} ready to send`}
                      </p>
                    </div>
                  </div>
                  {count > 0 ? (
                    <button
                      type="button"
                      onClick={() => setCart([])}
                      className="rounded-full px-2 py-1 text-xs font-semibold text-milk/60 underline-offset-4 transition-colors hover:text-milk hover:underline focus-visible:outline-sun"
                    >
                      Clear
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="order-scroll min-h-0 px-5 py-4 sm:px-6 lg:flex-1 lg:overflow-y-auto">
                {count === 0 ? (
                  <div className="rounded-[1.4rem] border border-dashed border-milk/20 p-6 text-center">
                    <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-milk/10 text-sun">
                      <Leaf className="size-6" aria-hidden="true" />
                    </span>
                    <p className="mt-3 font-display text-xl font-bold">
                      Start with a favourite.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-milk/65">
                      Tap &ldquo;Add to box&rdquo; on any green. Every addition
                      starts as a 60g pack — switch it to 80g or 100g right here.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-milk/50">
                      Ordering for a café or kitchen?{' '}
                      <a
                        href="/cafe"
                        className="font-semibold text-sun underline underline-offset-4 transition-colors hover:text-milk"
                      >
                        Bulk discounts start at 6 packs
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {cart.map((item) => {
                      const green = greens.find((entry) => entry.id === item.id)
                      if (!green) return null
                      const pack = getPack(item.pack)
                      return (
                        <li
                          key={item.id}
                          className="rounded-[1.35rem] border border-milk/10 bg-milk/[0.06] p-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-mint lg:size-10">
                              <Image
                                src={green.image}
                                alt=""
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-bold leading-tight">
                                {green.name}
                              </p>
                              <p className="mt-1 text-xs text-milk/60">
                                {pack.id} pack · {rupees(pack.price)} each
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromBox(item.id)}
                              aria-label={`Remove ${green.name} from box`}
                              className="flex size-8 shrink-0 items-center justify-center rounded-full text-milk/60 transition-colors hover:bg-milk/10 hover:text-milk focus-visible:outline-sun"
                            >
                              <X className="size-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div
                            className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-forest-deep/70 p-1 lg:mt-2"
                            role="group"
                            aria-label={`Pack size for ${green.name}`}
                          >
                            {packs.map((option) => (
                              <button
                                key={option.id}
                                type="button"
                                aria-pressed={item.pack === option.id}
                                onClick={() => updatePack(item.id, option.id)}
                                className={cn(
                                  'flex h-8 items-center justify-center rounded-full px-1 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-sun lg:h-7',
                                  item.pack === option.id
                                    ? 'bg-sun text-forest'
                                    : 'text-milk/65 hover:bg-milk/5 hover:text-milk',
                                )}
                              >
                                {option.id} · {rupees(option.price)}
                              </button>
                            ))}
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3 lg:mt-2">
                            <div className="flex items-center gap-1 rounded-full border border-milk/15 p-1">
                              <button
                                type="button"
                                onClick={() => changeQty(item.id, -1)}
                                aria-label={`Decrease ${green.name} quantity`}
                                className="flex size-7 items-center justify-center rounded-full text-milk/80 transition-colors hover:bg-milk/10 hover:text-milk focus-visible:outline-sun"
                              >
                                <Minus className="size-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => changeQty(item.id, 1)}
                                disabled={item.qty >= MAX_QTY}
                                aria-label={`Increase ${green.name} quantity`}
                                className="flex size-7 items-center justify-center rounded-full text-milk/80 transition-colors hover:bg-milk/10 hover:text-milk focus-visible:outline-sun disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <Plus className="size-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="font-display text-lg font-extrabold tabular-nums">
                              {rupees(pack.price * item.qty)}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>

              <div className="shrink-0 border-t border-milk/10 px-5 pb-4 pt-3.5 sm:px-6 sm:pb-5">
                  {count > 0 ? (
                    <div className="mb-3">
                      {discountPercent > 0 ? (
                        <div className="mb-2.5 rounded-2xl border border-sun/25 bg-sun/10 px-4 py-2.5">
                          <p className="text-xs font-bold uppercase tracking-[0.12em] text-sun">
                            Bulk &amp; café discount · {discountPercent}% off
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-3 text-sm text-milk/75">
                            <span>
                              Subtotal · {count}{' '}
                              {count === 1 ? 'pack' : 'packs'}
                            </span>
                            <span className="tabular-nums">
                              {rupees(subtotal)}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-3 text-sm font-semibold text-sun">
                            <span>You save</span>
                            <span className="tabular-nums">
                              −{rupees(discount)}
                            </span>
                          </div>
                        </div>
                      ) : null}
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-milk/70">
                            {count} {count === 1 ? 'pack' : 'packs'} in total
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-milk/50">
                            {nextTier
                              ? `Add ${packsToNextTier} more ${packsToNextTier === 1 ? 'pack' : 'packs'} for ${nextTier.discount}% off bulk pricing.`
                              : 'Top bulk discount unlocked.'}
                          </p>
                        </div>
                        <div className="text-right">
                          {discountPercent > 0 ? (
                            <p className="text-xs text-milk/45 tabular-nums line-through">
                              {rupees(subtotal)}
                            </p>
                          ) : null}
                          <p className="font-display text-3xl font-extrabold leading-none tracking-[-0.03em] text-sun tabular-nums">
                            {rupees(total)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {count > 0 ? (
                    <OrderLocationToggle
                      enabled={shareLocation}
                      status={locationStatus}
                      place={orderLocation?.place ?? null}
                      onToggle={toggleLocation}
                    />
                  ) : null}

                  <a
                    href={orderHref}
                    onClick={handleOrderClick}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-sun px-5 text-sm font-bold text-forest transition-colors hover:bg-sun/85 focus-visible:outline-sun"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    {count === 0
                      ? 'Order on WhatsApp'
                      : 'Send this box on WhatsApp'}
                  </a>
                  <p className="mt-2 text-center text-xs leading-snug text-milk/60">
                    {count === 0
                      ? "Tell us what you feel like — we'll help you pick."
                      : attachedLocation
                        ? "Opens WhatsApp with your box and location ready to send. We'll confirm pickup or local delivery in Belagavi."
                        : "Opens WhatsApp with your order ready to send. We'll confirm pickup or local delivery in Belagavi."}
                  </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div
        className={cn(
          'fixed inset-x-3 bottom-3 z-40 transition-all duration-300 lg:hidden',
          showBar
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0',
        )}
        aria-hidden={!showBar}
      >
        <a
          href="#order-box"
          tabIndex={showBar ? 0 : -1}
          className="flex items-center justify-between gap-3 rounded-full border border-milk/10 bg-forest py-2 pl-5 pr-2 text-milk shadow-[0_20px_45px_-18px_rgba(12,38,23,0.8)] focus-visible:outline-sun"
        >
          <span className="text-sm font-medium">
            <span className="font-bold text-sun">
              {count} {count === 1 ? 'pack' : 'packs'}
            </span>{' '}
            · {rupees(total)}
          </span>
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-sun px-4 text-sm font-bold text-forest">
            View box
            <ArrowDown className="size-4" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
