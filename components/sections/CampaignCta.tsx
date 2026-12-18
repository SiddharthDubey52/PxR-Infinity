import { WhatsAppButton } from '@/components/ui/Buttons'
import { site } from '@/lib/site'

/** WhatsApp + email strip inside an article. `topic` is pre-filled in both messages. */
export function CampaignCta({ topic, text, label = 'Share your brief', hindi = false }: { topic: string; text?: string; label?: string; hindi?: boolean }) {
  return (
    <aside className="card my-10 flex flex-col gap-5 border-accent/30 p-6 sm:p-8" aria-label={`Talk to us about ${topic}`}>
      <p className="text-lg font-semibold text-white">{text ?? `Planning ${topic}? Send us the brief and we’ll reply with a plan and quote.`}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <WhatsAppButton message={`Hi PXR Infinity! I'm interested in ${topic}.`} label={label} />
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(topic)}`} className="break-all">
          {hindi ? 'या ईमेल करें: ' : 'or email '}
          {site.email}
        </a>
      </div>
    </aside>
  )
}
