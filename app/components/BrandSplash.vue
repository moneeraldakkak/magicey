<script setup lang="ts">
const ready = useState('site-ready', () => false)
const visible = ref(true)
const leaving = ref(false)
const reduced = useMotionPreference()
let disposed = false
let fallback: ReturnType<typeof setTimeout> | undefined
let dissolve: ReturnType<typeof setTimeout> | undefined
function finish() {
  if (disposed || ready.value) return
  ready.value = true
  leaving.value = true
  dissolve = setTimeout(() => { visible.value = false; document.documentElement.classList.remove('site-loading') }, reduced.value ? 0 : 900)
}
onMounted(async () => {
  document.documentElement.classList.add('site-loading')
  fallback = setTimeout(finish, 8000)
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>(resolve => window.addEventListener('load', () => resolve(), { once: true }))
  const fonts = Promise.all([document.fonts.load('900 48px Nexa'), document.fonts.load('400 16px Poppins'), document.fonts.load('400 16px Almarai')])
  const images = Promise.all(Array.from(document.images).filter(image => image.loading !== 'lazy').map(image => image.decode().catch(() => {})))
  await Promise.all([loaded, fonts, images, new Promise(resolve => setTimeout(resolve, reduced.value ? 0 : 1500))])
  await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
  finish()
})
onBeforeUnmount(() => { disposed = true; clearTimeout(fallback); clearTimeout(dissolve); document.documentElement.classList.remove('site-loading') })
</script>
<template>
  <div v-if="visible" class="brand-splash" :class="{ 'is-leaving': leaving }" role="status" aria-label="Loading Magicey">
    <svg class="splash-logo" aria-hidden="true" width="281" height="196" viewBox="-4 -4 289 204" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M200.182 92.4167C183.86 99.341 168.634 108.02 153.478 116.839C141.633 123.716 129.812 130.64 118.13 137.775C114.912 139.74 112.51 139.623 109.526 137.424C99.8727 130.313 90.0562 123.435 80.3331 116.511C78.7009 117.774 79.4471 119.248 79.4471 120.465C79.4004 139.67 79.4471 158.876 79.4471 178.081C79.4471 190.315 73.9443 195.906 61.936 195.93C47.5495 195.93 33.1397 195.93 18.7531 195.93C7.51437 195.906 0.169526 188.888 0.122892 177.59C0.00630789 144.278 -0.11028 110.967 0.19284 77.6792C0.309425 65.2109 6.3252 55.6901 17.4007 49.6314C25.5617 45.1633 34.3988 43.0112 43.6323 42.6369C50.3942 42.3562 57.1794 42.5199 63.9646 42.5199C70.8898 42.5199 76.7423 45.4206 82.1285 49.4442C97.5643 61.0236 113 72.6264 128.389 84.276C135.128 89.3756 137.786 89.1183 143.196 82.545C159.284 63.0588 175.373 43.5726 191.438 24.0631C195.192 19.5249 199.553 15.8288 205.172 14.0042C220.911 8.85775 236.603 3.61777 252.902 0.483142C267.731 -2.37077 281.162 7.66471 280.999 24.0864C280.486 74.5446 280.835 125.026 280.812 175.484C280.812 188.748 273.607 195.953 260.41 195.953C234.505 195.953 208.576 195.883 182.671 196C174.767 196.023 168.238 193.356 162.619 187.812C152.476 177.8 142.24 167.905 131.84 158.174C129.159 155.671 128.716 154.361 131.747 151.647C152.755 132.91 174.114 114.593 195.565 96.3935C197.104 95.0835 198.667 93.7968 200.229 92.5102L200.182 92.4167Z" fill="none" stroke="#78AD96" stroke-width="2" pathLength="1"/>
</svg>


  </div>
</template>
