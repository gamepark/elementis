import { Cell, GRID_SIZE } from '@gamepark/elementis/material/Grid'
import { LocationType } from '@gamepark/elementis/material/LocationType'
import { Location } from '@gamepark/rules-api'
import { cardPitch, cardSize, gridCellCoordinates, gridEntryCoordinates } from '../locators/TableLayout'

/**
 * What the tutorial outlines or draws on the table (LocationType.TutorialMark, id): cards of the grid outlined together, or the
 * arrows of a move. A mark is only drawn while a step of the tutorial focuses it.
 */
export enum TutorialMark {
  /** The cards from the cell (x, y) to the cell z (y × 5 + x), outlined together: a zone */
  Cells = 1,
  /** 2 cards swapped: the cell (x, y) and its neighbour on the right (z = 0) or below it (z = 1) */
  Swap,
  /** A swap that is forbidden: the same arrow, crossed out */
  ForbiddenSwap,
  /** P-7: the played card goes back into the row y from the right, the cards slide towards the hole it left in the column x */
  PushFromRight
}

type Loc = Location<number, LocationType>

const mark = (id: TutorialMark, place: Partial<Loc>): Loc => ({ type: LocationType.TutorialMark, id, ...place })

/** The cards from a cell to another one, outlined together */
export const cellsMark = (from: Cell, to: Cell) => mark(TutorialMark.Cells, { ...from, z: to.y * GRID_SIZE + to.x })

/** The swap of 2 adjacent cards, allowed or forbidden */
export const swapMark = (a: Cell, b: Cell, forbidden = false) => {
  const first = a.x + a.y <= b.x + b.y ? a : b
  return mark(forbidden ? TutorialMark.ForbiddenSwap : TutorialMark.Swap, { x: first.x, y: first.y, z: a.x === b.x ? 1 : 0 })
}

/** P-7: the push of the played card back into its row, from the right */
export const pushFromRightMark = (hole: Cell) => mark(TutorialMark.PushFromRight, { ...hole })

type Area = { x: number; y: number; width: number; height: number }

/** Room around the cards outlined */
const outlinePadding = 0.3
/** The thickness of the band where an arrow between 2 cards is drawn */
export const arrowBand = 2

/** The place (centre) and the size of a mark on the table, in cm */
export function markArea({ id, x = 0, y = 0, z = 0 }: { id?: unknown; x?: number; y?: number; z?: number }): Area {
  switch (id) {
    case TutorialMark.Cells: {
      const to = { x: z % GRID_SIZE, y: Math.floor(z / GRID_SIZE) }
      const a = gridCellCoordinates(x, y)
      const b = gridCellCoordinates(to.x, to.y)
      return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        width: Math.abs(b.x - a.x) + cardSize + 2 * outlinePadding,
        height: Math.abs(b.y - a.y) + cardSize + 2 * outlinePadding
      }
    }
    case TutorialMark.Swap:
    case TutorialMark.ForbiddenSwap: {
      const a = gridCellCoordinates(x, y)
      const vertical = z === 1
      return {
        x: a.x + (vertical ? 0 : cardPitch / 2),
        y: a.y + (vertical ? cardPitch / 2 : 0),
        width: vertical ? arrowBand : cardPitch,
        height: vertical ? cardPitch : arrowBand
      }
    }
    case TutorialMark.PushFromRight: {
      const hole = gridCellCoordinates(x, y)
      const entry = gridEntryCoordinates(GRID_SIZE, y)
      return { x: (hole.x + entry.x) / 2, y: hole.y, width: entry.x - hole.x, height: arrowBand }
    }
    default:
      return { x: 0, y: 0, width: 1, height: 1 }
  }
}

/** The marks that outline cards; the others are arrows */
export const isArea = (id: unknown) => id === TutorialMark.Cells

/** The steps of the tutorial that light the panel of the largest zones, outside the table (see ZonesPanel) */
export const zonesLitSteps = new WeakSet<object>()
