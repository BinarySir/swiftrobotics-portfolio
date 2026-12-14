export function normalizeWhatsAppNumber(number: string): string {
  return number.replace(/[^\d]/g, '')
}

export function buildWhatsAppUrl(number: string, message: string): string {
  const digits = normalizeWhatsAppNumber(number)
  const text = encodeURIComponent(message)
  return `https://wa.me/${digits}?text=${text}`
}

export function buildTelUrl(number: string): string {
  return `tel:${number.replace(/[^\d+]/g, '')}`
}
