import { whatsappLink } from '~/utils/contact'

export function useContactInfo() {
  const config = useRuntimeConfig()
  return computed(() => {
    const contact = config.public.contact
    const whatsapp = String(contact.whatsapp).trim()
    const socials = [
      { label: 'Instagram', url: String(contact.instagram).trim(), icon: 'i-lucide-instagram' },
      { label: 'Facebook', url: String(contact.facebook).trim(), icon: 'i-lucide-facebook' },
      { label: 'LinkedIn', url: String(contact.linkedin).trim(), icon: 'i-lucide-linkedin' }
    ].filter(item => /^https?:\/\//i.test(item.url))
    return {
      whatsappUrl: whatsappLink(whatsapp),
      socials
    }
  })
}
