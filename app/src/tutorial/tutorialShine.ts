import { css, keyframes } from '@emotion/react'
import { gold } from './tutorialColors'
import { Tutorial } from './Tutorial'

let steps: number | undefined

/**
 * Whether the scripted part of the tutorial is being played: its legal moves are then only the one each step waits for. After the
 * last step, the player finishes the game freely and nothing shines anymore.
 */
export const isTutorialScripted = (game: { tutorial?: { step: number } }) => {
  if (!game.tutorial) return false
  steps ??= new Tutorial().steps.length
  return game.tutorial.step < steps
}

/**
 * What the tutorial waits for pulses with a golden glow, white at its heart, to show where to click or what to drag (as in Paneveggio):
 * it stands out from the cards that only glow (tutorialFocus).
 */
const pulse = keyframes`
  from { box-shadow: 0 0 0.1em 0.05em ${gold}; }
  to { box-shadow: 0 0 0.4em 0.35em #fff8d0, 0 0 1.8em 1em ${gold}; }
`

/** A card: its image pulses */
export const tutorialShine = css`
  > * {
    animation: ${pulse} 0.8s ease-in-out infinite alternate;
  }
`

/** A location, such as an arrow of a push: it pulses itself */
export const tutorialShineSelf = css`
  animation: ${pulse} 0.8s ease-in-out infinite alternate;
`
