import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
export function useSectionReveal(root: Ref<HTMLElement | null>) {
  let media: gsap.MatchMedia | undefined
  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      root.value?.querySelectorAll('[data-reveal]').forEach(element => {
        gsap.from(element, { y: 24, opacity: 0.35, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 94%', once: true } })
      })
    }, root.value ?? undefined)
  })
  onBeforeUnmount(() => media?.revert())
}
