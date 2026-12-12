import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { Power, powers } from '@gamepark/elementis/material/Power'
import { ElementCardId } from '@gamepark/elementis/rules/GridState'
import { CardDescription, ItemContext, MaterialDescription } from '@gamepark/react-game'
import { isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { ElementisCard, elementImage, elementImages, helpImage, powerImages } from '../images/Images'
import { cardBorderRadius, cardSize, helpCardSize } from '../locators/TableLayout'
import { isLitByTutorial, litCss } from '../tutorial/tutorialFocus'
import { cardEdgeCss, gridCardCss } from './GridHighlights'
import { canSwapOnClick, isPlayable, selectOnClick } from './GridSelection'
import { ElementCardHelp } from './help/ElementCardHelp'
import { ElementisCardHelp } from './help/ElementisCardHelp'
import { HelpCardHelp } from './help/HelpCardHelp'

type Context = ItemContext<number, MaterialType, LocationType>

/**
 * An Element card: its power side is the back, its element side the front. The element is hidden by the rules while the card is
 * on its power side, so the card shows its back. The element face also depends on the power, shown in 2 corners.
 */
class ElementCardDescription extends CardDescription<number, MaterialType, LocationType, ElementCardId> {
  width = cardSize
  height = cardSize
  borderRadius = cardBorderRadius
  backImages = powerImages
  help = ElementCardHelp

  getFrontId(itemId: ElementCardId) {
    return itemId?.front
  }

  getBackId(itemId: ElementCardId) {
    return itemId?.back
  }

  getImage(itemId: ElementCardId) {
    return itemId?.front ? elementImage(itemId.front, itemId.back) : undefined
  }

  getImages() {
    return [...elementImages, ...Object.values(powerImages)]
  }

  /**
   * A click on a card on its power side flips it where it is. A swap is played by dragging a card onto the other, or by a click on
   * each (GridSelection).
   */
  canShortClick(move: MaterialMove<number, MaterialType, LocationType>, context: Context) {
    if (canSwapOnClick(move, context)) return true
    if (!isMoveItemType(MaterialType.ElementCard)(move) || move.itemIndex !== context.index) return false
    const { x, y, rotation } = context.rules.material(MaterialType.ElementCard).getItem(context.index).location
    return !rotation && move.location.rotation === true && move.location.x === x && move.location.y === y
  }

  getShortClickLocalMove(context: Context) {
    return selectOnClick(context)
  }

  highlight(_item: MaterialItem<number, LocationType>, context: Context) {
    return isPlayable(context)
  }

  getItemExtraCss(item: MaterialItem<number, LocationType>, context: Context) {
    return gridCardCss(item, context)
  }
}

class ElementisCardDescription extends CardDescription<number, MaterialType, LocationType> {
  width = cardSize
  height = cardSize
  borderRadius = cardBorderRadius
  image = ElementisCard
  help = ElementisCardHelp

  /** The Elementis card is swapped by dragging it, or by a click on each card (GridSelection). */
  canShortClick(move: MaterialMove<number, MaterialType, LocationType>, context: Context) {
    return canSwapOnClick(move, context)
  }

  getShortClickLocalMove(context: Context) {
    return selectOnClick(context)
  }

  highlight(_item: MaterialItem<number, LocationType>, context: Context) {
    return isPlayable(context)
  }

  getItemExtraCss(item: MaterialItem<number, LocationType>, context: Context) {
    return gridCardCss(item, context)
  }
}

/**
 * A Help card explains a power of the game: its pattern and its text, printed in English, and in French for the French players
 * (materialI18n, as in Paneveggio).
 */
class HelpCardDescription extends CardDescription<number, MaterialType, LocationType, Power> {
  width = helpCardSize
  height = helpCardSize
  borderRadius = cardBorderRadius
  help = HelpCardHelp
  language = 'en'

  getImage(power: Power) {
    return helpImage(power, this.language)
  }

  getImages() {
    return powers.map((power) => helpImage(power, this.language))
  }

  getItemExtraCss(_item: MaterialItem<number, LocationType>, context: Context) {
    return [cardEdgeCss, isLitByTutorial(context) && litCss]
  }
}

class FrenchHelpCardDescription extends HelpCardDescription {
  language = 'fr'
}

export const Material: Partial<Record<MaterialType, MaterialDescription<number, MaterialType, LocationType>>> = {
  [MaterialType.ElementCard]: new ElementCardDescription(),
  [MaterialType.ElementisCard]: new ElementisCardDescription(),
  [MaterialType.HelpCard]: new HelpCardDescription()
}

/** The material printed in French */
export const materialI18n: Record<string, Partial<Record<MaterialType, MaterialDescription<number, MaterialType, LocationType>>>> = {
  fr: {
    [MaterialType.HelpCard]: new FrenchHelpCardDescription()
  }
}
