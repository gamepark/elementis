import { css } from '@emotion/react'
import { panelsColumn, tableBounds } from '../locators/TableLayout'
import { PlayerPanels } from './PlayerPanels'
import { ZonesPanel } from './ZonesPanel'

/** The panels are drawn 28 units wide (as on the screen before): they are scaled down to the width of their column on the table */
const PANEL_WIDTH = 28

/** The panels of the players, then the panel of the largest zones, in their column on the table (TableLayout.panelsColumn) */
export const PanelsColumn = () => (
  <div css={columnCss}>
    <div css={panelsCss}>
      <PlayerPanels />
      <ZonesPanel />
    </div>
  </div>
)

/** Placed in cm, like the cards */
const columnCss = css`
  position: absolute;
  left: ${panelsColumn.left - tableBounds.xMin}em;
  top: ${panelsColumn.top - tableBounds.yMin}em;
  width: ${panelsColumn.width}em;
`

/** Scaled down, inside the column: the font size must not change the place of the column */
const panelsCss = css`
  width: ${PANEL_WIDTH}em;
  font-size: ${panelsColumn.width / PANEL_WIDTH}em;
  display: flex;
  flex-direction: column;
  gap: 1em;
`
