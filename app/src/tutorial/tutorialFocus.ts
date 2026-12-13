import { css } from '@emotion/react'
import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { ItemContext } from '@gamepark/react-game'
import { Material, MaterialGame } from '@gamepark/rules-api'
import { taskCache } from '../material/taskCache'
import { gold } from './tutorialColors'
import { getTutorial } from './tutorialInstance'

type Game = MaterialGame<number, MaterialType, LocationType>

/** The cards each focus of the tutorial lights, among the cards it keeps in view (see Tutorial.light) */
export const litCards = new WeakMap<object, (game: Game) => Material<number, MaterialType, LocationType>[]>()

let cache: { key: string; lit: Map<number, Set<number>> } | undefined
const litOfTask = taskCache<Map<number, Set<number>> | undefined>()

/**
 * The cards lit by the current step of the tutorial, by material type. Computed once per step and state of the game, and the state
 * compared once per drawing of the table.
 */
const currentLitCards = (context: ItemContext): Map<number, Set<number>> | undefined =>
  litOfTask([context.rules.game], () => {
    const game = context.rules.game as Game
    const state = game.tutorial
    if (!state) return undefined
    const key = JSON.stringify([state.step, game.items])
    if (cache?.key !== key) {
      const focus = getTutorial().steps[state.step]?.focus
      const lit = new Map<number, Set<number>>()
      for (const material of (focus && litCards.get(focus)?.(game)) ?? []) {
        const indexes = lit.get(material.type) ?? new Set<number>()
        material.getIndexes().forEach((index) => indexes.add(index))
        lit.set(material.type, indexes)
      }
      cache = { key, lit }
    }
    return cache.lit
  })

/**
 * Whether a card is one the current step of the tutorial tells about: it glows, the others stay as they are (Ludo, 12/12/2026: "laisse
 * toutes les autres cartes mais met en lumière la ou les cartes concernées").
 */
export const isLitByTutorial = (context: ItemContext) => !!currentLitCards(context)?.get(context.type)?.has(context.index)

// A gold frame inside the edge of the card, on the item itself: the glow around the card is covered by its neighbours drawn after it
export const litCss = css`
  outline: 0.2em solid ${gold};
  outline-offset: -0.2em;
  border-radius: 0.4em;
  > * {
    box-shadow:
      0 0 0.2em 0.15em ${gold},
      0 0 1em 0.5em ${gold};
  }
`
