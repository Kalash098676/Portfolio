import * as THREE from 'three'

export const HULL = new THREE.MeshStandardMaterial({ color: '#cfc4ee', metalness: 0.3, roughness: 0.28 })
export const DARK = new THREE.MeshStandardMaterial({ color: '#150c2b', metalness: 0.75, roughness: 0.38 })
export const ROCK = new THREE.MeshStandardMaterial({ color: '#2a1a4d', metalness: 0.1, roughness: 0.95, flatShading: true })
export const NEON = new THREE.MeshBasicMaterial({ color: '#a855f7', toneMapped: false })
export const NEON_SOFT = new THREE.MeshBasicMaterial({ color: '#6d3fd6', toneMapped: false })
export const LILAC = new THREE.MeshBasicMaterial({ color: '#e0c8ff', toneMapped: false })
export const GLASS = new THREE.MeshBasicMaterial({
  color: '#8b5cf6', transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false,
})

/* Repeatable random numbers, so the world looks the same on every visit. */
export function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const make = (width, height, draw) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'), width, height)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

let halo
export const haloTexture = () =>
  (halo ??= make(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.25, 'rgba(255,255,255,.42)')
    g.addColorStop(0.6, 'rgba(255,255,255,.08)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }))

/* Soft clouds painted once from many translucent puffs. */
export const nebulaTexture = (seed) => {
  const source = document.createElement('canvas')
  source.width = source.height = 512
  paintNebula(source.getContext('2d'), seed)
  // A blur hides the fine grid that stacked translucent gradients leave behind.
  return make(256, 256, (c) => {
    c.filter = 'blur(5px)'
    c.drawImage(source, 0, 0, 256, 256)
  })
}

function paintNebula(c, seed) {
    const random = seeded(seed)
    c.globalCompositeOperation = 'lighter'
    let x = 256
    let y = 256
    for (let i = 0; i < 190; i++) {
      x += (random() - 0.5) * 92
      y += (random() - 0.5) * 64
      x += (256 - x) * 0.07
      y += (256 - y) * 0.09
      const r = 24 + random() * 84
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      const tone = ['124,58,237', '168,85,247', '67,56,202', '192,80,220'][Math.floor(random() * 4)]
      g.addColorStop(0, `rgba(${tone},.055)`)
      g.addColorStop(1, `rgba(${tone},0)`)
      c.fillStyle = g
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }
    // Fade the borders so the square never shows.
    c.globalCompositeOperation = 'destination-in'
    const edge = c.createRadialGradient(256, 256, 90, 256, 256, 256)
    edge.addColorStop(0, '#000')
    edge.addColorStop(1, 'transparent')
    c.fillStyle = edge
    c.fillRect(0, 0, 512, 512)
}

let windows
export const windowTexture = () =>
  (windows ??= make(64, 128, (c) => {
    const random = seeded(7)
    c.fillStyle = '#000'
    c.fillRect(0, 0, 64, 128)
    for (let y = 5; y < 124; y += 8)
      for (let x = 6; x < 58; x += 9) {
        if (random() < 0.45) continue
        c.fillStyle = ['#a855f7', '#c084fc', '#6d5cf6', '#f0dcff'][Math.floor(random() * 4)]
        c.globalAlpha = 0.35 + random() * 0.65
        c.fillRect(x, y, 5, 4)
      }
  }))

const FONT = "'Oxanium Variable', sans-serif"

export const labelTexture = (text, { width = 512, height = 128, size = 58, pill = false } = {}) =>
  make(width, height, (c) => {
    if (pill) {
      c.beginPath()
      c.roundRect(5, 14, width - 10, height - 28, (height - 28) / 2)
      c.fillStyle = 'rgba(15,8,34,.92)'
      c.fill()
      c.strokeStyle = '#a855f7'
      c.lineWidth = 4
      c.stroke()
    }
    let px = size
    do {
      c.font = `600 ${px}px ${FONT}`
      px -= 2
    } while (c.measureText(text).width > width - 56 && px > 14)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#f5f3ff'
    c.fillText(text, width / 2, height / 2 + 3)
  })

/* A panel with a title and a caption, used for certificates and for projects without a screenshot. */
export const cardTexture = (title, caption) =>
  make(640, 360, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#2b1758')
    g.addColorStop(1, '#0d0720')
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#a855f7'
    c.lineWidth = 6
    c.strokeRect(3, 3, w - 6, h - 6)
    c.fillStyle = '#f5f3ff'
    c.font = `600 48px ${FONT}`
    let line = ''
    let y = 100
    for (const word of title.split(' ')) {
      if (c.measureText(`${line}${word}`).width > w - 90) {
        c.fillText(line, 44, y)
        line = ''
        y += 56
      }
      line += `${word} `
    }
    c.fillText(line, 44, y)
    c.fillStyle = '#c084fc'
    c.font = `500 30px ${FONT}`
    c.fillText(caption, 44, h - 46)
  })
