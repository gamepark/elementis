import { css } from '@emotion/react'
import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { RuleId } from '@gamepark/elementis/rules/RuleId'
import { ItemContext, MaterialContext, usePlay, useRules } from '@gamepark/react-game'
import { isMoveItem, MaterialItem, MaterialMove, MaterialRules } from '@gamepark/rules-api'
import { useEffect } from 'react'
import { canPlay, myMoves } from './GridHighlights'

type Context = ItemContext<number, MaterialType, LocationType>
type Move = MaterialMove<number, MaterialType, LocationType>

/**
 * A swap without dragging, as the cards placed in Paneveggio (Ludo, 12/12/2026: dragging is awkward on a phone or a tablet). A click
 * on a card that can move selects it, on the screen only; the cards it can swap with light up, and a click on one of them plays the
 * swap. A click on the selected card unselects it. Dragging a card onto the other still works.
 */

const gridTypes = [MaterialType.ElementCard, MaterialType.ElementisCard]

/** The card selected, if it can still move: the selection of a card is kept once it has moved */
export const selectedCard = (context: MaterialContext<number, MaterialType, LocationType>) => {
  for (const type of gridTypes) {
    const selected = context.rules.material(type).selected()
    for (const index of selected.getIndexes()) {
      if (myMoves(context).some((move) => isMoveItem(move) && move.itemType === type && move.itemIndex === index)) return { type, index }
    }
  }
  return undefined
}

/** A move of the selected card onto this card: it swaps them */
const isSwapOnto = (move: Move, selected: { type: MaterialType; index: number }, item: MaterialItem<number, LocationType>) =>
  isMoveItem(move) &&
  move.itemType === selected.type &&
  move.itemIndex === selected.index &&
  move.location.type === LocationType.Grid &&
  item.location.type === LocationType.Grid &&
  move.location.x === item.location.x &&
  move.location.y === item.location.y

const isSelected = (context: Context, selected = selectedCard(context)) => selected?.type === context.type && selected.index === context.index

/** A click on this card plays the swap with the selected card */
export const canSwapOnClick = (move: Move, context: Context) => {
  const selected = selectedCard(context)
  if (!selected || isSelected(context, selected)) return false
  return isSwapOnto(move, selected, context.rules.material(context.type).getItem(context.index))
}

/** This card lights up: a card that can move, or once a card is selected, this card and the cards it can swap with */
export const isPlayable = (context: Context) => {
  const selected = selectedCard(context)
  if (!selected) return canPlay(context)
  const item = context.rules.material(context.type).getItem(context.index)
  return isSelected(context, selected) || myMoves(context).some((move) => isSwapOnto(move, selected, item))
}

/**
 * A click on a card that can move, when the click plays nothing: it is selected, the previous selection given up. With a card already
 * selected, the click gives it up first: a second click selects this one.
 */
export const selectOnClick = (context: Context) => {
  // Only the swaps of a power: a card to flip is flipped by the click (canShortClick), and the played card waiting to be pushed back
  // in (P-7) is played by a click on an arrow
  if (context.rules.game.rule?.id !== RuleId.ApplyPower || !canPlay(context)) return undefined
  if (context.rules.material(context.type).getItem(context.index).location.type !== LocationType.Grid) return undefined
  const selected = selectedCard(context)
  if (selected) return isSelected(context, selected) ? undefined : context.rules.material(selected.type).index(selected.index).unselectItem()
  return context.rules.material(context.type).index(context.index).selectItem()
}

/**
 * Gives up the selection once the power is applied. A moved item keeps its `selected` flag: without this, the card selected in a turn
 * was still selected in a later turn where it could move again, and a click on another card swapped it with that old selection.
 * As the framework does for the menus (DraggableMaterial), the selection is given up in an effect.
 */
export const useUnselectAfterPower = () => {
  const rules = useRules<MaterialRules<number, MaterialType, LocationType>>()
  const play = usePlay()
  useEffect(() => {
    if (!rules || rules.game.rule?.id === RuleId.ApplyPower) return
    for (const type of gridTypes) {
      for (const move of rules.material(type).selected().unselectItems()) play(move, { local: true })
    }
  }, [rules, play])
}

/** The selected card: lifted and lit in white and gold */
export const selectedCss = (context: Context) =>
  isSelected(context) &&
  css`
    transform: translateZ(1em) scale(1.06);
    > * {
      box-shadow:
        0 0 0 0.12em white,
        0 0 0.6em 0.3em gold;
    }
  `
