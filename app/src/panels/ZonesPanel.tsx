import { css } from '@emotion/react'
import { ElementisRules } from '@gamepark/elementis/ElementisRules'
import { elements } from '@gamepark/elementis/material/Element'
import { GridState, WIN_THRESHOLD } from '@gamepark/elementis/rules/GridState'
import { Memory } from '@gamepark/elementis/rules/Memory'
import { useRules } from '@gamepark/react-game'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ElementIcon } from '../material/ElementIcon'
import { getTutorial } from '../tutorial/tutorialInstance'
import { gold } from '../tutorial/tutorialColors'
import { zonesLitSteps } from '../tutorial/TutorialMark'


/** Whether the current step of the tutorial tells about this panel: it is not a material, the focus cannot light it */
const isLitByTutorial = (game: { tutorial?: { step: number } }) => {
  if (!game.tutorial) return false
  const step = getTutorial().steps[game.tutorial.step]
  return !!step && zonesLitSteps.has(step)
}

/**
 * The score help [R-8]: the size of the largest zone of each element, and the total out of 24, to reach 22 to win (F8).
 * Hidden in expert mode, where the score is only revealed at the end of the game.
 * It is behind a button that shows the total (Ludo, 12/12/2026 upright, 13/12/2026 in landscape: the panels of the players are bigger
 * without it); a click opens or closes it. It opens above the button, over the Help cards, towards the left (`opensTo`) at the right
 * end of the row of a screen held upright, or towards the right in the column of the landscape table. The tutorial opens it when it
 * tells about it.
 */
export const ZonesPanel = ({ opensTo }: { opensTo: 'left' | 'right' }) => {
  const { t } = useTranslation()
  const rules = useRules<ElementisRules>()
  const [open, setOpen] = useState(false)
  if (!rules || rules.remind(Memory.Expert)) return null
  const state = new GridState(rules.game)
  const zones = elements.map((element) => ({ element, size: state.largestZone(element).length }))
  const total = zones.reduce((sum, zone) => sum + zone.size, 0)
  const lit = isLitByTutorial(rules.game)
  const panel = (
    <div css={[panelCss, popoverCss, opensTo === 'left' ? toLeftCss : toRightCss, lit && litCss]} onClick={() => setOpen(false)}>
      <div css={titleCss}>{t('zones.title')}</div>
      {zones.map(({ element, size }) => (
        <div key={element} css={lineCss}>
          <ElementIcon element={element} />
          <span>{t(`element.${element}`)}</span>
          <span css={sizeCss}>{size}</span>
        </div>
      ))}
      <div css={[lineCss, totalCss]}>
        <span>{t('zones.total')}</span>
        <span css={sizeCss}>{t('zones.total.value', { total })}</span>
      </div>
      <div css={goalCss}>{t('zones.goal', { threshold: WIN_THRESHOLD })}</div>
    </div>
  )
  return (
    <div css={[buttonPlaceCss, opensTo === 'left' && inRowCss]}>
      <button css={[panelCss, buttonCss, lit && litCss]} onClick={() => setOpen(!open)}>
        <span>{t('zones.button')}</span>
        <span css={buttonTotalCss}>{t('zones.total.value', { total })}</span>
        <span>{open || lit ? '▾' : '▴'}</span>
      </button>
      {(open || lit) && panel}
    </div>
  )
}

/** The button and the panel it opens */
const panelCss = css`
  position: relative;
  padding: 1em 1.5em;
  border-radius: 1em;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 1em;
`

/** In the row, the button takes the room left by the panels of the players; in the column, its width */
const buttonPlaceCss = css`
  position: relative;
  flex: 1;
  align-self: stretch;
  min-height: 4em;
`

const inRowCss = css`
  max-width: 26em;
`

const buttonCss = css`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5em;
  padding: 0 0.8em;
  border: 0.1em solid ${gold};
  font-family: inherit;
  font-size: 2.4em;
  font-weight: bold;
  white-space: nowrap;
  cursor: pointer;
`

const buttonTotalCss = css`
  font-size: 1.2em;
`

/** Opened above the button, over the Help cards */
const popoverCss = css`
  position: absolute;
  bottom: calc(100% + 1em);
  width: 40em;
  background: rgba(0, 0, 0, 0.85);
  cursor: pointer;
`


const toLeftCss = css`
  right: 0;
`

/** In the column of the landscape table: as wide as the column, over the Help cards, not over the grid */
const toRightCss = css`
  left: 0;
  width: 100%;
  box-sizing: border-box;
`

/** Lit by the tutorial, above the darkened table */
const litCss = css`
  z-index: 1000;
  outline: 0.25em solid ${gold};
  box-shadow: 0 0 1.5em 0.5em ${gold};
`

const titleCss = css`
  font-weight: bold;
  font-size: 2.4em;
  margin-bottom: 0.3em;
`

const lineCss = css`
  display: flex;
  align-items: center;
  gap: 0.6em;
  font-size: 2.4em;
  line-height: 1.5;
`


const sizeCss = css`
  margin-left: auto;
  font-weight: bold;
`

const goalCss = css`
  font-size: 2em;
  font-style: italic;
  opacity: 0.8;
`

const totalCss = css`
  border-top: 0.05em solid rgba(255, 255, 255, 0.5);
  margin-top: 0.2em;
`
