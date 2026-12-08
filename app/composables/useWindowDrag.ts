export function useWindowDrag(open: Ref<boolean>, fullscreen: Ref<boolean>) {
  let movedWindow: HTMLElement | null = null
  let release: (() => void) | undefined
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
  function start(event: PointerEvent, edge?: string) {
    if (fullscreen.value || event.button !== 0) return
    if (!edge && (event.target as Element).closest('button,a,input')) return
    const handle = event.currentTarget as HTMLElement
    const dialog = handle.closest<HTMLElement>('[role="dialog"]')
    if (!dialog || dialog.dataset.windowTransitioning) return
    release?.()
    movedWindow = dialog
    const rect = dialog.getBoundingClientRect()
    Object.assign(dialog.style, { left: `${rect.left}px`, top: `${rect.top}px`, right: 'auto', bottom: 'auto', transform: 'none', translate: 'none', width: `${rect.width}px`, height: `${rect.height}px` })
    const origin = { x: event.clientX, y: event.clientY }
    if (edge) dialog.classList.add('window-resizing')
    handle.setPointerCapture(event.pointerId)
    event.preventDefault()
    event.stopPropagation()
    function move(next: PointerEvent) {
      if (next.pointerId !== event.pointerId) return
      const dx = next.clientX - origin.x
      const dy = next.clientY - origin.y
      if (!edge) {
        dialog!.style.left = `${clamp(rect.left + dx, 80 - rect.width, window.innerWidth - 80)}px`
        dialog!.style.top = `${clamp(rect.top + dy, 0, window.innerHeight - 48)}px`
        return
      }
      let left = rect.left, top = rect.top, width = rect.width, height = rect.height
      const minW = Math.min(360, window.innerWidth - 16)
      const minH = Math.min(300, window.innerHeight - 16)
      if (edge.includes('w')) { width = clamp(rect.width - dx, minW, Math.min(750, rect.right - 8)); left = rect.right - width }
      if (edge.includes('e')) width = clamp(rect.width + dx, minW, Math.min(750, window.innerWidth - rect.left - 8))
      if (edge.includes('n')) { height = clamp(rect.height - dy, minH, rect.bottom - 8); top = rect.bottom - height }
      if (edge.includes('s')) height = clamp(rect.height + dy, minH, window.innerHeight - rect.top - 8)
      Object.assign(dialog!.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` })
    }
    function end() { release?.() }
    release = () => {
      release = undefined
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', end)
      handle.removeEventListener('pointercancel', end)
      handle.removeEventListener('lostpointercapture', end)
      dialog!.classList.remove('window-resizing')
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', end)
    handle.addEventListener('pointercancel', end)
    handle.addEventListener('lostpointercapture', end)
  }
  function reset() {
    release?.()
    if (movedWindow) for (const property of ['left', 'top', 'right', 'bottom', 'transform', 'translate', 'width', 'height']) movedWindow.style.removeProperty(property)
    movedWindow = null
  }
  watch([open, fullscreen], reset)
  onMounted(() => window.addEventListener('resize', reset))
  onBeforeUnmount(() => { release?.(); window.removeEventListener('resize', reset) })
  return { startDrag: (event: PointerEvent) => start(event), startResize: start }
}
