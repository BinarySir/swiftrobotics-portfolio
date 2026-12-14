import { MessageCircle } from 'lucide-react'
import { primaryContact, siteConfig } from '../../data/siteConfig'
import { buildWhatsAppUrl } from '../../utils/whatsapp'

type Props = {
  label?: string
  message?: string
  number?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function WhatsAppButton({
  label = 'Chat on WhatsApp',
  message = siteConfig.whatsappMessages.general,
  number = primaryContact.phone,
  variant = 'primary',
  className = '',
}: Props) {
  const href = buildWhatsAppUrl(number, message)
  const styles =
    variant === 'primary'
      ? 'bg-[#2be6f7]/80 text-[#062a30] hover:bg-[#2be6f7]'
      : 'border border-brand-border bg-white text-brand-text hover:border-brand-dark/20 hover:bg-brand-lightAlt'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyanBright ${styles} ${className}`.trim()}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {label}
    </a>
  )
}
