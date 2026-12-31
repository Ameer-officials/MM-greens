import { MessageCircle, Plus } from 'lucide-react'
import { faqs } from '@/lib/faq'
import { WHATSAPP_MESSAGES, whatsappLink } from '@/lib/site'

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
            Good to know
          </p>
          <h2 className="mt-4 max-w-md font-display text-4xl font-extrabold leading-[0.97] tracking-[-0.03em] text-balance sm:text-5xl">
            Good questions, simple answers.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Send us a message on
            WhatsApp and we&apos;ll help you out.
          </p>
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.question)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-forest/15 bg-card px-6 text-sm font-bold text-forest transition-colors hover:border-leaf hover:bg-mint"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>

        <div className="border-t border-border">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-border">
              <summary className="flex items-center justify-between gap-5 py-5 text-left font-display text-lg font-bold leading-snug tracking-[-0.01em] text-forest [&::-webkit-details-marker]:hidden sm:text-xl">
                {faq.question}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-forest transition-transform duration-200 group-open:rotate-45 group-open:border-forest group-open:bg-forest group-open:text-milk">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="max-w-2xl pb-6 pr-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.answer}
                {faq.id === 'bulk' ? (
                  <>
                    {' '}
                    <a
                      href={whatsappLink(WHATSAPP_MESSAGES.bulk)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-leaf underline underline-offset-4 transition-colors hover:text-forest"
                    >
                      Message us about bulk orders on WhatsApp
                    </a>
                    .
                  </>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
