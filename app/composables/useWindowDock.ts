import { windowMotionFrames } from '~/utils/windowMotion'

export interface MinimizedWindow {
  id: string
  title: string
  icon: string
  busy: boolean
  restore: () => void
  close: () => void
}

export function useWindowDock(open: Ref<boolean>, title: ComputedRef<string>, icon: string, windowElement?: () => HTMLElement | null | undefined) {
  const windows = useState<MinimizedWindow[]>('minimized-windows', () => [])
  const reduced = useMotionPreference()
  const minimized = ref(false)
  const id = useId()
  let animation: Animation | undefined
  let revision = 0
  function remove() { windows.value = windows.value.filter(item => item.id !== id) }
  function dockEntry() { return document.querySelector<HTMLElement>(`[data-dock-id="${CSS.escape(id)}"]`) }
  function cleanup() {
    revision++
    animation?.cancel()
    animation = undefined
    windowElement?.()?.removeAttribute('data-window-transitioning')
    minimized.value = false
    remove()
  }
  function close() { cleanup(); open.value = false }

  async function restore() {
    const entry = windows.value.find(item => item.id === id)
    if (!entry || entry.busy || !minimized.value) return
    entry.busy = true
    const token = ++revision
    const from = dockEntry()?.getBoundingClientRect()
    minimized.value = false
    await nextTick()
    if (token !== revision) return
    const el = windowElement?.()
    if (el) el.dataset.windowTransitioning = 'restore'
    try {
      if (el && from && !reduced.value) {
        const to = el.getBoundingClientRect()
        const frames = windowMotionFrames(from, to, to, getComputedStyle(el).transform)
        animation = el.animate(frames.map((frame, index) => ({ ...frame, opacity: index ? 1 : 0.15 })), {
          duration: 340, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both'
        })
        await animation.finished
      }
    } catch {} finally {
      if (token === revision) {
        animation?.cancel()
        animation = undefined
        el?.removeAttribute('data-window-transitioning')
        remove()
        el?.focus({ preventScroll: true })
      }
    }
  }

  async function minimize() {
    const el = windowElement?.()
    if (!open.value || minimized.value || el?.dataset.windowTransitioning) return
    const token = ++revision
    if (el) el.dataset.windowTransitioning = 'minimize'
    remove()
    windows.value.push({ id, title: title.value, icon, busy: true, restore, close })
    await nextTick()
    if (token !== revision) return
    const target = dockEntry()
    try {
      if (el && target && !reduced.value) {
        const from = el.getBoundingClientRect()
        const to = target.getBoundingClientRect()
        const frames = windowMotionFrames(from, to, from, getComputedStyle(el).transform)
        animation = el.animate(frames.map((frame, index) => ({ ...frame, opacity: index ? 0.15 : 1 })), {
          duration: 360, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both'
        })
        await animation.finished
      }
      if (token !== revision) return
      minimized.value = true
      await nextTick()
    } catch {} finally {
      if (token === revision) {
        animation?.cancel()
        animation = undefined
        el?.removeAttribute('data-window-transitioning')
        const entry = windows.value.find(item => item.id === id)
        if (entry) entry.busy = false
        await nextTick()
        if (minimized.value) target?.querySelector<HTMLButtonElement>('.window-dock-restore')?.focus({ preventScroll: true })
      }
    }
  }

  watch(open, cleanup)
  watch(title, value => { const item = windows.value.find(item => item.id === id); if (item) item.title = value })
  watch(reduced, value => { if (value) animation?.finish() })
  onBeforeUnmount(cleanup)
  return { minimized, minimize }
}
