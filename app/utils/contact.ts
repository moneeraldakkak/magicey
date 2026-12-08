export function whatsappLink(value: string) {
  const input = value.trim()
  if (!/^\+?[\d\s().-]+$/.test(input)) return ''
  const number = input.replace(/\D/g, '')
  return /^[1-9]\d{6,14}$/.test(number) ? `https://wa.me/${number}` : ''
}
