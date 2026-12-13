import { css } from '@emotion/react'
import { DevToolsHub, GameTable, GameTableNavigation, useGame } from '@gamepark/react-game'
import { MaterialGame } from '@gamepark/rules-api'
import { useEffect, useState } from 'react'
import { isPortrait, tableBounds } from './locators/TableLayout'
import { useUnselectAfterPower } from './material/GridSelection'
import { CornerCharacters } from './material/CornerCharacters'
import { TableDecor } from './material/TableDecor'
import { PanelsColumn } from './panels/PanelsColumn'
import { gold, goldLight, night, nightLight } from './theme'
import { tutorialMargin } from './tutorial/tutorialLayout'
import { isTutorialScripted } from './tutorial/tutorialShine'
import { usePopupBesideGrid } from './tutorial/usePopupBesideGrid'

export function GameDisplay() {
  const game = useGame<MaterialGame>()
  const portrait = usePortrait()
  useUnselectAfterPower()
  usePopupBesideGrid(game)
  // The panels are on the table: it is centred on the screen, also vertically on a 4:3 screen (a tablet). During the tutorial, it leaves
  // a band free on the right of the screen, or at the bottom of a screen held upright, for the popups (tutorialLayout).
  const tutorial = game && isTutorialScripted(game) ? tutorialMargin() : { right: 0, bottom: 0 }
  // Upright, the menu button of the framework is in the bottom left corner: the table stays above it, not to cover the first player
  const margin = { top: 7, left: 0, right: tutorial.right, bottom: Math.max(tutorial.bottom, portrait ? 7 : 0) }
  // Upright, the table has another layout (TableLayout): it is drawn again from scratch when the screen turns. It is then kept at the
  // top of the screen, under the header, rather than centred (Ludo, 12/12/2026)
  return (
    <>
      <CornerCharacters />
      <GameTable key={portrait ? 'portrait' : 'landscape'} {...tableBounds()} margin={margin} verticalCenter={!portrait}>
        <TableDecor />
        <GameTableNavigation css={navigation} />
        <PanelsColumn />
        {process.env.NODE_ENV === 'development' && <DevToolsHub fabBottom="calc(5em)" />}
      </GameTable>
    </>
  )
}

/** Whether the screen is held upright, followed when it turns or when the window is resized */
const usePortrait = () => {
  const [portrait, setPortrait] = useState(isPortrait)
  useEffect(() => {
    const onResize = () => setPortrait(isPortrait())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return portrait
}

/** The zoom buttons: night discs with a golden edge, as the windows (theme). The selector is doubled to win over the framework. */
const navigation = css`
  && button {
    color: ${gold};
    background: ${night};
    border: 0.08em solid ${gold};
    box-shadow: 0 0.08em 0.3em rgba(0, 0, 0, 0.6);
    filter: none;
    &:disabled {
      color: #6e6e82;
      border-color: #6e6e82;
      background: ${night};
    }
    &:not(:disabled):hover {
      color: ${goldLight};
    }
    &:not(:disabled):active {
      background: ${nightLight};
    }
  }
`
