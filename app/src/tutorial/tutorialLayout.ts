/**
 * Where the popups go beside the grid, on any screen. A fixed place only fits a wide screen. On a tablet (4:3) the popup went off the
 * screen, and on a phone held sideways it covered the grid. The framework never zooms out beyond the table, so the focus cannot make
 * room for the popup. Instead, during the tutorial, the table leaves a band free on the right of the screen (GameDisplay), and the
 * popup sits in it.
 */

/** The unit of the popup and of the margins of the table: the font size of the page (1vh, less on a screen narrower than the table) */
const emPx = () => parseFloat(getComputedStyle(document.body).fontSize) || 9

/** Half of the width of the screen, in that unit */
const halfScreen = () => window.innerWidth / 2 / emPx()

/** Between the popup and the edge of the screen, and between the popup and the table */
const gap = 2

/** Narrower than the default (80em), to fit beside the grid; narrower still on a smaller screen */
const popupWidth = () => (halfScreen() >= 100 ? 60 : 48)

/** The band left free on the right of the screen while the tutorial is scripted */
export const tutorialBand = () => popupWidth() + 2 * gap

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
