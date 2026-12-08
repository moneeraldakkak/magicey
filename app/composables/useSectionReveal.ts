export function useSectionReveal(root: Ref<HTMLElement | null>) {
  const reduced = useMotionPreference()
  const ready = useState('site-ready', () => false)
  let observer: IntersectionObserver | undefined
  let mutations: MutationObserver | undefined
  const animations = new Set<Animation>()
  const pending = new Set<HTMLElement>()
  let seen = new WeakSet<HTMLElement>()
  const selector = '[data-reveal], .eyebrow, .hero h1, .hero-description, .hero-actions, .hero-bottom, .nav-inner, .services-label, .portfolio-heading > p, .portfolio-radio-scroll, .portfolio-content > a, .portfolio-content > button, .video-grid > .video-card'
  function reset() {
    observer?.disconnect()
    mutations?.disconnect()
    animations.forEach(animation => animation.cancel())
    animations.clear()
    pending.forEach(element => { element.style.opacity = ''; element.style.filter = ''; element.style.transform = '' })
    pending.clear()
  }
  function setup() {
    reset()
    if (!ready.value || reduced.value || !root.value) return
    seen = new WeakSet()
    observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
        const element = entry.target as HTMLElement
        observer?.unobserve(element)
        element.style.opacity = ''
        element.style.filter = ''
        element.style.transform = ''
        pending.delete(element)
        const animation = element.animate([
          { opacity: 0, filter: 'blur(10px)', transform: 'translateY(32px)' },
          { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0)' }
        ], { duration: 850, delay: Math.min(index * 75, 300), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })
        animations.add(animation)
        animation.onfinish = () => { animations.delete(animation); animation.cancel() }
      })
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' })
    const scan = () => root.value?.querySelectorAll<HTMLElement>(selector).forEach(element => {
      if (seen.has(element)) return
      seen.add(element)
      element.style.opacity = '0'
      element.style.filter = 'blur(10px)'
      element.style.transform = 'translateY(32px)'
      pending.add(element)
      observer?.observe(element)
    })
    scan()
    mutations = new MutationObserver(scan)
    mutations.observe(root.value, { childList: true, subtree: true })
  }
  watch([reduced, ready], setup, { flush: 'post' })
  onMounted(setup)
  onBeforeUnmount(reset)
}

