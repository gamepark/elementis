import { css } from '@emotion/react'
import { isPortrait, panelsColumn, tableBounds } from '../locators/TableLayout'
import { PlayerPanels } from './PlayerPanels'
import { ZonesPanel } from './ZonesPanel'

/** The panels of the players are drawn 28 units wide (as on the screen before) */
const PLAYER_PANEL_WIDTH = 28

/**
 * The panels of the players, then the panel of the largest zones, in their place on the table (TableLayout.panelsColumn): a column
 * right of the grid, or upright a row below the Help cards: the players side by side on the left, the zones on the right
 * (Ludo, 12/12/2026).
 */
export const PanelsColumn = () => {
  const { left, top, width, scale } = panelsColumn()
  const { xMin, yMin } = tableBounds()
  const row = isPortrait()
  // Placed in cm, like the cards. Scaled down inside their place: the font size must not change the place of the panels
  return (
    <div css={columnCss} style={{ left: `${left - xMin}em`, top: `${top - yMin}em`, width: `${width}em` }}>
      <div css={[panelsCss, row && rowCss]} style={{ fontSize: `${scale}em`, width: `${width / scale}em` }}>
        {row ? (
          <>
            <div css={playersCss}>
              <PlayerPanels />
            </div>
            <ZonesPanel row />
          </>
        ) : (
          <>
            <PlayerPanels />
            <ZonesPanel />
          </>
        )}
      </div>
    </div>
  )
}

const columnCss = css`
  position: absolute;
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
const playersCss = css`
  flex: none;
  display: flex;
  gap: 1em;
  > * {
    flex: 0 0 ${PLAYER_PANEL_WIDTH}em;
  }
`
