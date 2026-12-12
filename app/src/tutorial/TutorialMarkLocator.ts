import { css } from '@emotion/react'
import { LocationType } from '@gamepark/elementis/material/LocationType'
import { MaterialType } from '@gamepark/elementis/material/MaterialType'
import { LocationDescription, Locator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { isArea, markArea } from './TutorialMark'
import { TutorialMarkContent } from './TutorialMarkContent'
import { gold } from './tutorialColors'

type Loc = Location<number, LocationType>

const notClickable = css`
  pointer-events: none;
`

const outlined = css`
  border: 0.12em solid ${gold};
  border-radius: 0.6em;
  box-shadow: 0 0 0.5em ${gold};
`

/**
 * The marks of the tutorial on the table (see TutorialMark). They are drawn only when a step of the tutorial focuses them, and catch
 * no click: the cards under them are still played.
 */
class TutorialMarkDescription extends LocationDescription<number, MaterialType, LocationType> {
  content = TutorialMarkContent

  getLocationSize(location: Loc) {
    const { width, height } = markArea(location)
    return { width, height }
  }

  getExtraCss(location: Loc) {
    return isArea(location.id) ? [notClickable, outlined] : notClickable
  }
}

export class TutorialMarkLocator extends Locator<number, MaterialType, LocationType> {
  locationDescription = new TutorialMarkDescription()

  getCoordinates(location: Loc) {
    const { x, y } = markArea(location)
    return { x, y, z: 1 }
  }
}
