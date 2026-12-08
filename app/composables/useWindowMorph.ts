import { windowMotionFrames } from '~/utils/windowMotion'

export function useWindowMorph(fullscreen: Ref<boolean>, open: Ref<boolean>) {
  const bar = ref<HTMLElement | null>(null)
  const reduced = useMotionPreference()
  const geometry = ['left', 'top', 'right', 'bottom', 'transform', 'translate', 'width', 'height'] as const
  let savedGeometry: Partial<CSSStyleDeclaration> = {}
  let animation: Animation | undefined
  const element = () => bar.value?.closest<HTMLElement>('[role="dialog"]')

  function cancel() {
    animation?.cancel()
    animation = undefined
    element()?.removeAttribute('data-window-transitioning')
  }

  async function maximize() {
    const el = element()
    if (!el || el.dataset.windowTransitioning) return
    el.dataset.windowTransitioning = 'maximize'
    const before = el.getBoundingClientRect()
    if (!fullscreen.value) savedGeometry = Object.fromEntries(geometry.map(key => [key, el.style[key]]))
    fullscreen.value = !fullscreen.value
    await nextTick()
    if (!open.value) { cancel(); return }
    if (!fullscreen.value) Object.assign(el.style, savedGeometry)
    const after = el.getBoundingClientRect()
    try {
      if (!reduced.value) {
        animation = el.animate(windowMotionFrames(before, after, after, getComputedStyle(el).transform), {
          duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both'
        })
        await animation.finished
      }
    } catch {} finally { cancel() }
  }

  watch(open, value => { if (!value) cancel() })
  watch(reduced, value => { if (value) animation?.finish() })
  onBeforeUnmount(cancel)
  return { bar, element, maximize }
}
