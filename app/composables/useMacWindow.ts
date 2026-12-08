export function useMacWindow(open: Ref<boolean>, fullscreen: Ref<boolean>) {
  const handle = ref<HTMLElement | null>(null)
  const reduced = useMotionPreference()
  let animation: Animation | undefined
  let minimizing = false
  const windowElement = () => handle.value?.closest<HTMLElement>('[role="dialog"]')
  async function minimize() {
    if (minimizing) return
    const element = windowElement()
    if (!element || reduced.value) { open.value = false; return }
    minimizing = true
    animation?.cancel()
    const base = getComputedStyle(element).transform
    animation = element.animate([
      { transform: base, opacity: 1, offset: 0 },
      { transform: `${base} translateY(28px) scale(1.02,.92)`, opacity: 1, offset: 0.2 },
      { transform: `${base} translateY(38dvh) scale(.12,.05)`, opacity: 0, offset: 1 }
    ], { duration: 480, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' })
    try { await animation.finished; open.value = false } catch {} finally { minimizing = false }
  }
  async function toggleFullscreen() {
    if (minimizing) return
    const element = windowElement()
    animation?.cancel()
    const before = element?.getBoundingClientRect()
    fullscreen.value = !fullscreen.value
    await nextTick()
    if (!element || !before || reduced.value) return
    const after = element.getBoundingClientRect()
    const base = getComputedStyle(element).transform
    const dx = before.left + before.width / 2 - after.left - after.width / 2
    const dy = before.top + before.height / 2 - after.top - after.height / 2
    const sx = before.width / after.width
    const sy = before.height / after.height
    animation = element.animate([
      { transform: `${base} translate(${dx}px,${dy}px) scale(${sx},${sy})` },
      { transform: `${base} scale(1.025,.98)`, offset: .72 },
      { transform: base }
    ], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' })
  }
  onBeforeUnmount(() => animation?.cancel())
  return { handle, minimize, toggleFullscreen }
}
