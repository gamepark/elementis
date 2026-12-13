import { Cell, orthogonalNeighbors } from '@gamepark/elementis/material/Grid'
import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { Power } from '@gamepark/elementis/material/Power'
import { GridState } from '@gamepark/elementis/rules/GridState'
import { MaterialTutorial, TutorialStep } from '@gamepark/react-game'
import { isMoveItem, Location, Material, MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { Trans } from 'react-i18next'
import { gameTextComponents } from '../material/GameText'
import { cellsMark, pushFromRightMark, swapMark, zonesLitSteps } from './TutorialMark'
import { litCards } from './tutorialFocus'
import { titleAboveGrid } from '../locators/TableLayout'
import { bandSize, besideGrid, inBand } from './tutorialLayout'
import { elementisCell, firstCell, me, pushCell, secondCell, TutorialSetup } from './TutorialSetup'

type Game = MaterialGame<number, MaterialType, LocationType>
type Move = MaterialMove<number, MaterialType, LocationType>
type Step = TutorialStep<number, MaterialType, LocationType>
type Focus = NonNullable<Step['focus']>

const text = (key: string) => () => <Trans i18nKey={key} components={gameTextComponents} />

/** Around what the focus shows; above the grid, up to the top of the title, which went under the header (Ludo, 13/12/2026) */
const margin = () => ({ top: titleAboveGrid() + 1, bottom: 2, left: 2, right: 2 })

/** The popup beside the grid, on the right of the screen that the table leaves free (tutorialLayout) */
const onRight = besideGrid
/** The steps of the push: the popup stays in the band, beside the played card that waits on the right of the grid */
const inBandRight = inBand
const narrow = bandSize

/** Turn 2: the Elementis card, above the 2 Water cards, goes to its neighbour on the left */
const elementisLeft: Cell = { x: firstCell.x - 1, y: firstCell.y }

/** Turn 3: the Fire card comes back in from the right of its row, and the card at the end slides into the hole. */
const pushEntry = { type: LocationType.GridEntry, x: 5, y: pushCell.y }

/** A step that lights the panel of the largest zones, outside the table (see ZonesPanel) */
const litZones = (step: Step): Step => {
  zonesLitSteps.add(step)
  return step
}

/**
 * A solo game: the player plays every turn (F20), there is no bot in Elementis. The script is script-tuto.txt.
 * Each popup tells one thing: the whole grid stays in view, nothing is darkened, and the cards it tells about glow (Ludo, 12/12/2026:
 * "laisse toutes les autres cartes mais met en lumière la ou les cartes concernées"). The card to play pulses (GridHighlights), and
 * the moves are drawn (TutorialMark).
 * Turn 1 flips the card above the Elementis card and swaps them; turn 2 flips a second Water card, forming a zone, and moves the
 * Elementis card away; turn 3 shows the push. Then the player finishes the game.
 */
export class Tutorial extends MaterialTutorial<number, MaterialType, LocationType> {
  version = 2
  options = { players: 1 }
  setup = new TutorialSetup()

  players = [{ id: me }]

  /** The card (Element or Elementis) in a cell. */
  private cardAt = (game: Game, { x, y }: Cell) => {
    const at = (type: MaterialType) => this.material(game, type).location((location) => location.type === LocationType.Grid && location.x === x && location.y === y)
    const elementis = at(MaterialType.ElementisCard)
    return elementis.length ? elementis : at(MaterialType.ElementCard)
  }

  private cards = (game: Game, cells: Cell[]) => cells.map((cell) => this.cardAt(game, cell))

  private helpCard = (game: Game, power: Power) => this.material(game, MaterialType.HelpCard).id(power)

  /** P-7: the played card, waiting beside the grid to be pushed back in */
  private pushedCard = (game: Game) => this.material(game, MaterialType.ElementCard).location(LocationType.PushedCard)

  /** The whole grid, and the Help cards beside it: the zoom keeps them in view, with the title above them */
  private grid = (game: Game) => [
    this.material(game, MaterialType.ElementCard).location(LocationType.Grid),
    this.material(game, MaterialType.ElementisCard),
    this.material(game, MaterialType.HelpCard)
  ]

  /**
   * The focus of a step: the whole grid and the Help cards, and what lies beside them that the step tells about, in view; the cards it tells about glow
   * (see tutorialFocus), and its marks are drawn. The framework does not play down the other cards.
   */
  private light = (lit: (game: Game) => Material<number, MaterialType, LocationType>[], locations: (game: Game) => Location<number, LocationType>[] = () => []): Focus => {
    const focus: Focus = (game) => ({ materials: [...this.grid(game), ...lit(game)], locations: locations(game), margin: margin(), highlight: undefined })
    litCards.set(focus, lit)
    return focus
  }

  /** The card in a cell is flipped. */
  private flip = (cell: Cell) => (move: Move) => isMoveItem(move) && move.location.rotation === true && move.location.x === cell.x && move.location.y === cell.y && move.location.type === LocationType.Grid

  /** The card in a cell is moved onto another cell, or the other way round: the same swap, whichever card the player takes first. */
  private swap = (from: Cell, to: Cell) => (move: Move, game: Game) => this.moveOnto(from, to, move, game) || this.moveOnto(to, from, move, game)

  private moveOnto = (from: Cell, to: Cell, move: Move, game: Game) => {
    if (!isMoveItem(move) || move.location.type !== LocationType.Grid || move.location.x !== to.x || move.location.y !== to.y) return false
    const { x, y } = this.material(game, move.itemType).getItem(move.itemIndex).location
    return x === from.x && y === from.y
  }

  private pushTo = (move: Move) => isMoveItem(move) && move.location.type === pushEntry.type && move.location.x === pushEntry.x && move.location.y === pushEntry.y

  steps: Step[] = [
    { popup: { text: text('tuto.welcome') } },
    { popup: { text: text('tuto.goal') } },
    {
      popup: { text: text('tuto.grid'), position: onRight, size: narrow },
      focus: this.light(() => [])
    },
    {
      popup: { text: text('tuto.elementis'), position: onRight, size: narrow },
      focus: this.light((game) => [this.material(game, MaterialType.ElementisCard)])
    },
    {
      popup: { text: text('tuto.help-cards'), position: onRight, size: narrow },
      focus: this.light((game) => [this.material(game, MaterialType.HelpCard)])
    },
    {
      popup: { text: text('tuto.turn'), position: onRight, size: narrow },
      focus: this.light(() => [])
    },
    // Turn 1
    {
      popup: { text: text('tuto.flip.first'), position: onRight, size: narrow },
      focus: this.light((game) => this.cards(game, [elementisCell, ...orthogonalNeighbors(elementisCell)])),
      move: { filter: this.flip(firstCell) }
    },
    {
      popup: { text: text('tuto.power.first'), position: onRight, size: narrow },
      focus: this.light((game) => [...this.cards(game, [firstCell]), this.helpCard(game, Power.PlayedAdjacentSwap)])
    },
    {
      popup: { text: text('tuto.swap.first'), position: onRight, size: narrow },
      focus: this.light(
        (game) => this.cards(game, [firstCell, elementisCell]),
        () => [swapMark(firstCell, elementisCell)]
      ),
      move: { filter: this.swap(firstCell, elementisCell) }
    },
    // Turn 2: the Elementis card is now above the Water card
    {
      popup: { text: text('tuto.flip.second'), position: onRight, size: narrow },
      focus: this.light((game) => this.cards(game, [firstCell, elementisCell, ...new GridState(game).flippableCells])),
      move: { filter: this.flip(secondCell) }
    },
    litZones({
      popup: { text: text('tuto.zone'), position: onRight, size: narrow },
      focus: this.light(
        (game) => this.cards(game, [elementisCell, secondCell]),
        () => [cellsMark(elementisCell, secondCell)]
      )
    }),
    {
      popup: { text: text('tuto.same-element'), position: onRight, size: narrow },
      focus: this.light(
        (game) => [...this.cards(game, [elementisCell, secondCell]), this.helpCard(game, Power.AdjacentSwap)],
        () => [swapMark(elementisCell, secondCell, true)]
      )
    },
    {
      popup: { text: text('tuto.anchor'), position: onRight, size: narrow },
      focus: this.light(
        (game) => this.cards(game, [firstCell, elementisLeft]),
        () => [swapMark(elementisLeft, firstCell)]
      ),
      move: { filter: this.swap(firstCell, elementisLeft) }
    },
    {
      popup: { text: text('tuto.last-move'), position: onRight, size: narrow },
      focus: this.light(
        (game) => this.cards(game, [firstCell, elementisLeft]),
        () => [swapMark(elementisLeft, firstCell, true)]
      )
    },
    // Turn 3
    {
      popup: { text: text('tuto.flip.push'), position: onRight, size: narrow },
      focus: this.light((game) => this.cards(game, [elementisCell, pushCell])),
      move: { filter: this.flip(pushCell) }
    },
    {
      // The Fire card has already left the grid: it waits beside it
      popup: { text: text('tuto.power.push'), position: inBandRight, size: narrow },
      focus: this.light((game) => [this.pushedCard(game), this.helpCard(game, Power.Push)])
    },
    {
      popup: { text: text('tuto.push'), position: inBandRight, size: narrow },
      focus: this.light(
        (game) => [this.pushedCard(game), ...this.cards(game, [3, 4].map((x) => ({ x, y: pushCell.y })))],
        () => [pushEntry, pushFromRightMark(pushCell)]
      ),
      move: { filter: this.pushTo }
    },
    // The panel of the zones opens in the column left of the grid: the popup stays in the band on the right
    litZones({ popup: { text: text('tuto.score'), position: onRight, size: narrow } }),
    { popup: { text: text('tuto.two-players') } },
    { popup: { text: text('tuto.go') } }
  ]
}
