import { css } from '@emotion/react'
import { ReactNode } from 'react'
import { isPortrait, panelsRow, playersPlace, tableBounds, zonesPlace } from '../locators/TableLayout'
import { PlayerPanels } from './PlayerPanels'
import { ZonesPanel } from './ZonesPanel'

/** The panels of the players are drawn 28 units wide (as on the screen before) */
const PLAYER_PANEL_WIDTH = 28

/**
 * The panels of the players and the button of the largest zones, in their place on the table (TableLayout). In landscape, in the
 * column left of the grid: the players above the Help cards, the zones below them (Ludo, 13/12/2026). Upright, in a row below the
 * Help cards: the players side by side on the left, the zones on the right (Ludo, 12/12/2026).
 */
export const PanelsColumn = () => {
  if (isPortrait()) {
    const { left, top, width, scale } = panelsRow()
    return (
      <Place left={left} top={top} width={width} scale={scale} row>
        <div css={playersRowCss}>
          <PlayerPanels />
        </div>
        <ZonesPanel opensTo="left" />
      </Place>
    )
  }
  const players = playersPlace()
  const zones = zonesPlace()
  return (
    <>
      <Place left={players.left} top={players.bottom} width={players.width} scale={players.scale} above>
        <PlayerPanels />
      </Place>
      <Place {...zones}>
        <ZonesPanel opensTo="right" />
      </Place>
    </>
  )
}

/** `above`: the place ends at `top` instead of starting there. `row`: the panels side by side */
type PlaceProps = { left: number; top: number; width: number; scale: number; above?: boolean; row?: boolean; children: ReactNode }

/** A place on the table, in cm like the cards. The panels inside are scaled down: their font size must not change the place */
const Place = ({ left, top, width, scale, above, row, children }: PlaceProps) => {
  const { xMin, yMin } = tableBounds()
  return (
    <div css={[placeCss, above && aboveCss]} style={{ left: `${left - xMin}em`, top: `${top - yMin}em`, width: `${width}em` }}>
      <div css={[panelsCss, row && rowCss]} style={{ fontSize: `${scale}em`, width: `${width / scale}em` }}>
        {children}
      </div>
    </div>
  )
}

const placeCss = css`
  position: absolute;
`

/** The panels of the players end at the top of the place: they grow upwards, as many as there are players */
const aboveCss = css`
  transform: translateY(-100%);
`

const panelsCss = css`
  display: flex;
  flex-direction: column;
  gap: 1em;
`

const rowCss = css`
  flex-direction: row;
  align-items: flex-start;
  gap: 2em;
`

/** In the row, the panels of the players side by side (Ludo, 12/12/2026), each as wide as in the landscape column */
const playersRowCss = css`
  flex: none;
  display: flex;
  gap: 1em;
  > * {
    flex: 0 0 ${PLAYER_PANEL_WIDTH}em;
  }
`
