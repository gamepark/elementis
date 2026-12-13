// The 4 characters of the elements, one in each corner of the screen, on the colour of its element (Ludo, 13/12/2026; CornerCharacters).
// First version: cut from the middle of an Element card of the publisher (709 × 709 px), inside its frame, clear of the 2 squares of
// the power and of the decoration along the sides. The dark background of the card becomes transparent, as for the star of the decor.
// The stars of the card are removed: the cut went through them (Ludo, 13/12/2026). The character fades out towards a rounded outline,
// so that it melts into the table instead of looking framed (Ludo, 13/12/2026).
// To be replaced by the illustrations alone if the publisher sends them.
// Run: node scripts/convert-characters.mjs [folder of the publisher's PNG cards] [output folder]
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const source = process.argv[2] ?? '../../Test BGA/misc/Sources/cartes PNG 2026'
const out = process.argv[3] ?? 'app/src/images/decor/characters'

/**
 * The Element faces of the power P-1: Water = 2, Air = 17, Fire = 32, Earth = 47 (app/src/images/README.md), with their stars, in
 * pixels of the card: centre and radius of the star with its halo
 */
const cards = {
  water: { n: 2, stars: [[504, 108, 52], [130, 352, 110]] },
  air: { n: 17, stars: [[615, 266, 90], [130, 464, 40]] },
  fire: { n: 32, stars: [[169, 129, 48], [538, 235, 100]] },
  earth: { n: 47, stars: [[140, 163, 95], [535, 518, 50]] }
}

/** Inside the frame, right of the left decoration and of the bottom left square, left of the top right square */
const region = { left: 150, top: 36, width: 404, height: 640 }

/**
 * The rounded outline the character fades out towards: a superellipse in the cut, of this exponent (2: an ellipse, more: closer to the
 * rectangle). The fading starts at this fraction of the way from the centre.
 */
const outline = 2.4
const fadeFrom = 0.5

/** How far the edge of a star is erased gradually, as a fraction of its radius */
const starSoftness = 0.25

const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))

for (const [name, { n, stars }] of Object.entries(cards)) {
  const file = `${source}/cartes-carrees-Elementis-2026_${n}.png`
  const { data, info } = await sharp(file).extract(region).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  // The background of the card: the colour of the top left corner of the cut
  const background = Math.max(data[0], data[1], data[2])
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4
      const max = Math.max(data[i], data[i + 1], data[i + 2])
      const alpha = Math.max(0, Math.min(1, (max - background - 12) / 110))
      if (alpha > 0) for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.round(data[i + c] / alpha))
      const nx = Math.abs((x + 0.5) / info.width - 0.5) * 2
      const ny = Math.abs((y + 0.5) / info.height - 0.5) * 2
      const d = Math.pow(Math.pow(nx, outline) + Math.pow(ny, outline), 1 / outline)
      const edge = 1 - smooth((d - fadeFrom) / (1 - fadeFrom))
      let star = 1
      for (const [sx, sy, r] of stars) {
        const distance = Math.hypot(x + region.left - sx, y + region.top - sy) / r
        star = Math.min(star, smooth((distance - (1 - starSoftness)) / starSoftness))
      }
      data[i + 3] = Math.round(alpha * edge * star * 255)
    }
  }
  writeFileSync(`${out}/${name}.webp`, await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 90 }).toBuffer())
}
