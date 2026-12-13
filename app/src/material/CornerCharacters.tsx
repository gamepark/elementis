import { css } from '@emotion/react'
import { useEffect, useRef } from 'react'
import air from '../images/decor/characters/air.webp'
import earth from '../images/decor/characters/earth.webp'
import fire from '../images/decor/characters/fire.webp'
import water from '../images/decor/characters/water.webp'
import { columnLeft, gridEdge, isPortrait, tableBounds } from '../locators/TableLayout'

/**
 * The 4 characters of the elements, one in each corner of the screen, on the colour of its element (TableBackground): Water and Fire at
 * the top, Earth and Air at the bottom (Ludo, 13/12/2026). They are part of the background, fixed to the screen behind the table: the
 * table keeps all its room, even on a small screen, and the cards, panels and buttons go over them. Their images come from the cards
 * (scripts/convert-characters.mjs).
 * In landscape, each one is centred in the free space between the game and its edge of the screen, when that space is wide enough for
 * it (Ludo, 13/12/2026: on a large screen, they were off-centre); otherwise it stays against the edge, and when it would be mostly behind the game, it is hidden (Ludo, 13/12/2026: on the left of a tablet held sideways). The game is the left column of the
 * panels and the Help cards on one side, the grid with its arrows on the other.
 */
export const CornerCharacters = () => {
  const layer = useRef<HTMLDivElement>(null)
  useCentredInFreeSpace(layer)
  return (
    <div ref={layer} css={layerCss} aria-hidden>
      <img src={water} alt="" css={[characterCss, topCss, leftCss]} />
      <img src={fire} alt="" css={[characterCss, topCss, rightCss]} />
      <img src={earth} alt="" css={[characterCss, bottomCss, leftCss]} />
      <img src={air} alt="" css={[characterCss, bottomCss, rightCss]} />
    </div>
  )
}

/**
 * Sets on the layer how far from its edge of the screen each side's characters are, from the box of the table on the screen, which
 * spans the bounds of the table (tableBounds); followed on each frame, as the table zooms or the window is resized.
 */
const useCentredInFreeSpace = (layer: React.RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    let frame = 0
    let last = ''
    const follow = () => {
      const element = layer.current
      const table = document.querySelector('.react-transform-component')
      const character = element?.querySelector('img')
      if (element && table && character) {
        let left: number | undefined = 0
        let right: number | undefined = 0
        if (!isPortrait()) {
          const box = table.getBoundingClientRect()
          const { xMin, xMax } = tableBounds()
          const toScreen = (x: number) => box.left + ((x - xMin) / (xMax - xMin)) * box.width
          const width = character.getBoundingClientRect().width
          left = offset(toScreen(columnLeft), width)
          right = offset(window.innerWidth - toScreen(gridEdge), width)
        }
        const next = `${left} ${right}`
        if (next !== last) {
          last = next
          setSide(element, 'left', left)
          setSide(element, 'right', right)
        }
      }
      frame = requestAnimationFrame(follow)
    }
    follow()
    return () => cancelAnimationFrame(frame)
  }, [layer])
}

/**
 * From the edge of the screen: in the middle of a free space wide enough for the character, else against the edge, or undefined to hide
 * it when the free space is less than half of it
 */
const offset = (space: number, width: number) => (space > width ? Math.round((space - width) / 2) : space >= width / 2 ? 0 : undefined)

const setSide = (element: HTMLElement, side: 'left' | 'right', distance?: number) => {
  element.style.setProperty(`--${side}`, `${distance ?? 0}px`)
  element.style.setProperty(`--${side}-visibility`, distance === undefined ? 'hidden' : 'visible')
}

const layerCss = css`
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
`

/** As tall as a good third of the screen, less on a narrow one, and a little dimmed: they stay a background */
const characterCss = css`
  position: absolute;
  height: min(42vh, 30vw);
  opacity: 0.6;
`

/** Below the header of the framework (about 5.6em), not to be cut by it (Ludo, 13/12/2026) */
const topCss = css`
  top: calc(6em + 1vh);
`
const bottomCss = css`
  bottom: 0;
`
const leftCss = css`
  left: var(--left, 0);
  visibility: var(--left-visibility, visible);
`
const rightCss = css`
  right: var(--right, 0);
  visibility: var(--right-visibility, visible);
`
