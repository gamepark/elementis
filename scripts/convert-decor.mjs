// The decoration of the table, around the cards (Ludo, 12/12/2026): the title as printed on the rules, and a shining star cut from
// the cover (app/public/cover-1920.jpg), whose dark background becomes transparent.
// The title (scripts/rules-title.png) was extracted from app/public/rules-fr.pdf with its transparency.
// Run: node scripts/convert-decor.mjs
import sharp from 'sharp'

const cover = 'app/public/cover-1920.jpg'
const out = 'app/src/images/decor'

await sharp('scripts/rules-title.png').webp({ quality: 92, alphaQuality: 95 }).toFile(`${out}/title.webp`)

const pieces = {
  star: [cover, { left: 1445, top: 120, width: 300, height: 260 }]
}

for (const [name, [source, region]] of Object.entries(pieces)) {
  const { data, info } = await sharp(source).extract(region).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  // The background is dark: the brighter a pixel than the background, the more opaque; its colour is kept, un-premultiplied
  const background = Math.max(data[0], data[1], data[2])
  for (let i = 0; i < data.length; i += 4) {
    const max = Math.max(data[i], data[i + 1], data[i + 2])
    const alpha = Math.max(0, Math.min(1, (max - background - 12) / 110))
    if (alpha > 0) for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.round(data[i + c] / alpha))
    data[i + 3] = Math.round(alpha * 255)
  }
  await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 90 }).toFile(`${out}/${name}.webp`)
}
