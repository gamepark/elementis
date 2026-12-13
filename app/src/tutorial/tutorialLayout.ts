import { isPortrait } from '../locators/TableLayout'

/**
 * Where the popups go beside the grid, on any screen. A fixed place only fits a wide screen. On a tablet (4:3) the popup went off the
 * screen, and on a phone held sideways it covered the grid. The framework never zooms out beyond the table, so the focus cannot make
 * room for the popup. Instead, during the tutorial, the table leaves a band free on the right of the screen (GameDisplay), and the
 * popup sits in it. On a screen held upright, the band is at the bottom, and the popup is laid in it by the theme (theme.tutorial).
 */

/** The unit of the popup and of the margins of the table: the font size of the page (1vh, less on a screen narrower than the table) */
const emPx = () => parseFloat(getComputedStyle(document.body).fontSize) || 9

/** Half of the width of the screen, in that unit */
const halfScreen = () => window.innerWidth / 2 / emPx()

/** Between the popup and the edge of the screen, and between the popup and the table */
const gap = 2

/** Narrower than the default (80em), to fit beside the grid; narrower still on a smaller screen */
const popupWidth = () => (halfScreen() >= 100 ? 60 : 48)

/**
 * Upright, the height of the band at the bottom, for the longest popup. A tablet (3:4) writes it on fewer, wider lines than a phone:
 * the band of a phone made the table of a tablet far too small (Ludo, 12/12/2026).
 */
const portraitBand = () => (window.innerWidth / window.innerHeight > 0.6 ? 24 : 34)

/** The margins the table leaves free while the tutorial is scripted */
export const tutorialMargin = () => (isPortrait() ? { right: 0, bottom: portraitBand() } : { right: popupWidth() + 2 * gap, bottom: 0 })

/** The position of a popup in the band, a little low to stay clear of the panels; read when the popup is drawn */
export const inBand = {
  get x() {
    return halfScreen() - gap - popupWidth() / 2
  },
  y: 12
}

/** The size of a popup in the band; read when the popup is drawn */
export const bandSize = {
  get width() {
    return popupWidth()
  }
}

/**
 * The same place, but the popup is then moved left, to the middle between the grid and the edge of the screen: in the band, it stuck to
 * the edge, far from the grid (Ludo, 13/12/2026). The empty place of the played card of a push is between them; the steps of the push
 * keep the popup in the band, beside that card (usePopupBesideGrid).
 */
export const besideGrid = {
  get x() {
    return inBand.x
  },
  y: inBand.y
}

/** In pixels, how far left the popup beside the grid moves from the band, for the right edge of the grid at gridRight on the screen */
export const besideGridShift = (gridRight: number) => {
  const em = emPx()
  const width = popupWidth() * em
  const inBandCenter = window.innerWidth / 2 + inBand.x * em
  const middle = (gridRight + window.innerWidth) / 2
  // Never over the grid, never further right than the band
  return Math.min(0, Math.max(middle, gridRight + gap * em + width / 2) - inBandCenter)
}
