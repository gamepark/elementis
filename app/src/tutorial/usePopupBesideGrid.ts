import { MaterialGame } from '@gamepark/rules-api'
import { useEffect } from 'react'
import { gridWidth, isPortrait, tableBounds } from '../locators/TableLayout'
import { getTutorial } from './tutorialInstance'
import { besideGrid, besideGridShift } from './tutorialLayout'
import { isTutorialScripted } from './tutorialShine'

/** The CSS variable the theme moves the popups of the tutorial by (theme.tutorial.container) */
export const popupShiftVariable = '--elementis-popup-shift'

/**
 * Moves the popup of a step placed beside the grid (besideGrid) to the middle between the grid and the edge of the screen. The framework
 * reads the place of a popup only when it draws it, before the zoom of the step, so the popup is moved by a CSS variable, followed on
 * each frame while the table zooms or the window is resized. The right edge of the grid is read from the box of the table on the screen,
 * which spans the bounds of the table (tableBounds).
 */
export const usePopupBesideGrid = (game?: MaterialGame) => {
  const step = game && isTutorialScripted(game) ? game.tutorial!.step : undefined
  useEffect(() => {
    const root = document.documentElement.style
    if (step === undefined || getTutorial().steps[step]?.popup?.position !== besideGrid) return
    let shift = ''
    let frame = 0
    const follow = () => {
      const table = document.querySelector('.react-transform-component')
      if (table && !isPortrait()) {
        const box = table.getBoundingClientRect()
        const { xMin, xMax } = tableBounds()
        const gridRight = box.left + ((gridWidth / 2 - xMin) / (xMax - xMin)) * box.width
        const next = `${Math.round(besideGridShift(gridRight))}px`
        if (next !== shift) root.setProperty(popupShiftVariable, (shift = next))
      }
      frame = requestAnimationFrame(follow)
    }
    follow()
    return () => {
      cancelAnimationFrame(frame)
      root.removeProperty(popupShiftVariable)
    }
  }, [step])
}
