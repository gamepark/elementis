import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { Power } from '@gamepark/elementis/material/Power'
import { Memory } from '@gamepark/elementis/rules/Memory'
import { RuleId } from '@gamepark/elementis/rules/RuleId'
import { MaterialContext, MaterialGameAnimations } from '@gamepark/react-game'
import { isMoveItem, MaterialMove } from '@gamepark/rules-api'

type Move = MaterialMove<number, MaterialType, LocationType>
type Context = MaterialContext<number, MaterialType, LocationType>

export const gameAnimations = new MaterialGameAnimations<number, MaterialType, LocationType>()

const isTutorial = (context: Context) => !!context.rules.game.tutorial

/** A move of a card onto the grid, while a power is applied */
const isPowerMove = (move: Move, context: Context) =>
  isMoveItem(move) && move.location.type === LocationType.Grid && context.rules.game.rule?.id === RuleId.ApplyPower

/** P-7: the cards of a push slide one after the other towards the hole, then the played card comes in */
const isPushSlide = (move: Move, context: Context) => isPowerMove(move, context) && context.rules.remind(Memory.PlayedPower) === Power.Push

/** The second card of a swap, which takes the place the first one left */
const isSwapCompletion = (move: Move, context: Context) => isPowerMove(move, context) && !!context.rules.remind(Memory.MoveOrigin)

/**
 * The moves of the grid, tuned as in Paneveggio (Ludo, 12/12/2026). By default a move lasts 1 second: a push of 4 cards lasted 5 seconds.
 * In the tutorial, everything is a little slower, to follow what moves. The first configuration that matches a move applies.
 */
gameAnimations.configure((move, context) => isPushSlide(move, context) && !isTutorial(context)).duration(450)
gameAnimations.configure((move, context) => isPushSlide(move, context) && isTutorial(context)).duration(800)
gameAnimations.configure((move, context) => isSwapCompletion(move, context) && !isTutorial(context)).duration(600)
gameAnimations.configure((move, context) => isSwapCompletion(move, context) && isTutorial(context)).duration(1000)
gameAnimations.configure((move, context) => isMoveItem(move) && isTutorial(context)).duration(1300)
