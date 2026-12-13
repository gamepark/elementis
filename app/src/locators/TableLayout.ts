import { GRID_SIZE } from '@gamepark/elementis/material/Grid'

/**
 * The whole table, in centimetres, at the scale of the real square cards.
 * The 5 × 5 grid in the middle, the Help cards of the 6 powers of the game on its left, in 2 columns of 3.
 * Around the grid, room for the arrows of a push (P-7); on its right, room for the played card waiting to be pushed back in.
 */
export const cardSize = 6
export const cardBorderRadius = 0.4
export const cardGap = 0.2
export const cardPitch = cardSize + cardGap

export const gridWidth = GRID_SIZE * cardPitch - cardGap

/** The center of a cell of the grid, the grid being centered on the table. */
export const gridCellCoordinates = (x: number, y: number) => ({
  x: (x - (GRID_SIZE - 1) / 2) * cardPitch,
  y: (y - (GRID_SIZE - 1) / 2) * cardPitch
})

/** P-7: the arrows just outside the grid, in front of the ends of the rows and columns. */
export const arrowSize = 2.6
const arrowGap = 0.4
const arrowBand = arrowGap + arrowSize

/** P-7: an entry is at x = -1 or 5 (left or right of row y), or y = -1 or 5 (above or below column x). */
export const gridEntryCoordinates = (x: number, y: number) => {
  const last = GRID_SIZE - 1
  const cell = gridCellCoordinates(Math.min(Math.max(x, 0), last), Math.min(Math.max(y, 0), last))
  const offset = cardSize / 2 + arrowGap + arrowSize / 2
  return {
    x: cell.x + (x < 0 ? -offset : x > last ? offset : 0),
    y: cell.y + (y < 0 ? -offset : y > last ? offset : 0)
  }
}

/**
 * Two layouts of the table (Ludo, 12/12/2026: on a phone or a tablet held upright, the landscape table was far too small).
 * In both, the title is in the middle above the grid (Ludo, 13/12/2026).
 * Landscape: a column on the left of the grid: the panels of the players, the Help cards in 2 columns of 3, then the button of the
 * largest zones (Ludo, 13/12/2026); the played card waits on the right of the grid.
 * Portrait: the played card above the right end of the grid; the Help cards in one row below the grid, then the panels in one row (as
 * few rows as possible: a tablet held upright is limited by its height).
 * The layout follows the shape of the screen; GameDisplay draws the table again when it changes.
 */
export const isPortrait = () => typeof window !== 'undefined' && window.innerHeight > window.innerWidth

/** The edge of the grid with its arrows, from its center */
export const gridEdge = gridWidth / 2 + arrowBand

export const helpCardSize = cardSize
const helpCardPitch = helpCardSize + cardGap

/** Landscape: the column on the left of the grid, as wide as 2 Help cards */
const columnWidth = 2 * helpCardPitch - cardGap
export const columnLeft = -gridEdge - 1.5 - columnWidth

/** The panels are drawn at this scale of their units: in landscape, a panel of a player (28 units) is as wide as the column */
const panelsScale = columnWidth / 28

/**
 * Landscape: the top of the Help cards, below the panels of 2 players (about 9.3 cm), the column centred on the grid with its
 * button of the zones below them.
 */
const landscapeHelpTop = -5.3
const landscapeHelpBottom = landscapeHelpTop + 3 * helpCardPitch - cardGap
const columnGap = 0.8
/** The panels of the players a little higher above the Help cards (Ludo, 13/12/2026) */
const playersGap = 2

/** Portrait: the top of the Help cards, below the arrows of the grid */
const portraitHelpTop = gridEdge + 0.8

/** The Help cards: 2 columns of 3 left of the grid, or one row of 6 below it, as wide as the grid with its arrows */
export const helpCardCoordinates = (x: number) =>
  isPortrait()
    ? { x: (x - 2.5) * helpCardPitch, y: portraitHelpTop + helpCardSize / 2 }
    : { x: columnLeft + helpCardSize / 2 + (x % 2) * helpCardPitch, y: landscapeHelpTop + helpCardSize / 2 + Math.floor(x / 2) * helpCardPitch }

/** The title, as printed on the rules: its image is 696 × 236 */
const titleRatio = 236 / 696

/** Portrait: the band above the grid, for the title and the played card */
const portraitTopBand = cardSize + 0.5

/** Landscape: the title above the grid, bigger than in portrait (Ludo, 13/12/2026) */
const landscapeTitleWidth = 17
/**
 * Close to the grid (Ludo, 13/12/2026): the title goes down into the band of the arrows above the grid, empty except during a push,
 * when the arrows are drawn over the bottom of the title
 */
const landscapeTitleOverlap = 1.6
const landscapeTopBand = landscapeTitleWidth * titleRatio + 0.4 - landscapeTitleOverlap
const landscapeTitleY = -gridEdge - landscapeTopBand + 0.2 + (landscapeTitleWidth * titleRatio) / 2

/** P-7: the played card waits on the right of the grid, beyond the arrows; in portrait, above its right end, over the arrows */
export const pushedCardCoordinates = () =>
  isPortrait() ? { x: gridEdge - cardSize / 2, y: -gridEdge - portraitTopBand / 2 } : { x: gridEdge + 1 + cardSize / 2, y: 0 }

/**
 * Portrait: the panels below the Help cards, bigger: the 2 players and the button of the largest zones fill the width of the row
 * (2 × 28 units, the gaps, about 22 units for the button). The height of the row is the height of a panel of a player.
 */
const portraitPanelsTop = portraitHelpTop + helpCardSize + 1.6
const portraitPanelsScale = 0.45
const portraitPanelsHeight = 4.6

/** Portrait: the row of the panels below the Help cards, as wide as them */
export const panelsRow = () => ({ left: -gridEdge, top: portraitPanelsTop, width: 2 * gridEdge, scale: portraitPanelsScale })

/**
 * Landscape: the panels of the players above the Help cards, their bottom just above them whatever their number, and the button of
 * the largest zones below the Help cards (Ludo, 13/12/2026).
 */
export const playersPlace = () => ({ left: columnLeft, bottom: landscapeHelpTop - playersGap, width: columnWidth, scale: panelsScale })
export const zonesPlace = () => ({ left: columnLeft, top: landscapeHelpBottom + columnGap, width: columnWidth, scale: panelsScale })

/** The title and the stars of the decor (TableDecor), each centred on (x, y) */
export const decorPrints = () =>
  isPortrait()
    ? {
        title: { x: 0, y: -gridEdge - portraitTopBand / 2, width: 13 },
        stars: [
          { x: -10, y: -gridEdge - portraitTopBand / 2 - 1, width: 2.6 },
          { x: -gridEdge + arrowBand / 2, y: gridEdge - arrowBand / 2, width: 1.8 },
          { x: gridEdge - arrowBand / 2, y: gridEdge - arrowBand / 2, width: 2 }
        ]
      }
    : {
        title: { x: 0, y: landscapeTitleY, width: landscapeTitleWidth },
        stars: [
          { x: -landscapeTitleWidth / 2 - 1.5, y: landscapeTitleY - 0.6, width: 2.6 },
          { x: gridEdge - arrowBand / 2, y: -gridEdge + arrowBand / 2, width: 2 },
          { x: -gridEdge + arrowBand / 2, y: gridEdge - arrowBand / 2, width: 1.8 }
        ]
      }

/** From the top of the grid up to the top of the title: the tutorial keeps the title in view when it zooms on the grid */
export const titleAboveGrid = () => {
  const { y, width } = decorPrints().title
  return -gridWidth / 2 - (y - (width * titleRatio) / 2)
}

export const tableBounds = () => {
  if (isPortrait()) {
    return {
      xMin: -gridEdge - 0.5,
      xMax: gridEdge + 0.5,
      yMin: -gridEdge - portraitTopBand - 0.3,
      yMax: portraitPanelsTop + portraitPanelsHeight + 0.5
    }
  }
  return {
    xMin: columnLeft - 1,
    xMax: pushedCardCoordinates().x + cardSize / 2 + 1,
    yMin: -gridEdge - landscapeTopBand - 0.3,
    yMax: gridEdge + 0.5
  }
}
