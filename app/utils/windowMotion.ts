export interface WindowRect { left: number; top: number; width: number; height: number }

export function windowRectDelta(rect: WindowRect, layout: WindowRect) {
  return {
    x: rect.left + rect.width / 2 - layout.left - layout.width / 2,
    y: rect.top + rect.height / 2 - layout.top - layout.height / 2,
    scaleX: rect.width / Math.max(1, layout.width),
    scaleY: rect.height / Math.max(1, layout.height)
  }
}

export function windowMotionFrames(from: WindowRect, to: WindowRect, layout: WindowRect, baseTransform: string) {
  return [from, to].map(rect => {
    const delta = windowRectDelta(rect, layout)
    const base = baseTransform === 'none' ? '' : baseTransform
    return {
      transform: `${base} translate(${delta.x}px, ${delta.y}px) scale(${delta.scaleX}, ${delta.scaleY})`,
      transformOrigin: 'center center'
    }
  })
}
