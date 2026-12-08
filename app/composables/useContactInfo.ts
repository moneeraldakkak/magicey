import { whatsappLink } from '~/utils/contact'

export function useContactInfo() {
  const config = useRuntimeConfig()
  return computed(() => {
    const contact = config.public.contact
    const whatsapp = String(contact.whatsapp).trim()
    const socials = [
      { label: 'Instagram', url: String(contact.instagram).trim(), icon: 'i-lucide-instagram' },
      { label: 'TikTok', url: String(contact.tiktok).trim(), icon: 'i-lucide-music-2' },
      { label: 'LinkedIn', url: String(contact.linkedin).trim(), icon: 'i-lucide-linkedin' },
      { label: 'YouTube', url: String(contact.youtube).trim(), icon: 'i-lucide-youtube' }
    ].filter(item => /^https?:\/\//i.test(item.url))
    return {
      email: String(contact.email).trim(),
      phone: String(contact.phone).trim(),
      whatsappUrl: whatsappLink(whatsapp),
      socials
    }
  })
}
