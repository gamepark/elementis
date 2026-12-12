import { DevToolsHub, GameTable, GameTableNavigation, useGame } from '@gamepark/react-game'
import { MaterialGame } from '@gamepark/rules-api'
import { tableBounds } from './locators/TableLayout'
import { TableDecor } from './material/TableDecor'
import { PanelsColumn } from './panels/PanelsColumn'
import { tutorialBand } from './tutorial/tutorialLayout'
import { isTutorialScripted } from './tutorial/tutorialShine'

export function GameDisplay() {
  const game = useGame<MaterialGame>()
  // The panels are on the table: it is centred on the screen, also vertically on a 4:3 screen (a tablet). During the tutorial, it leaves
  // a band free on the right for the popups (tutorialLayout).
  const margin = { top: 7, left: 0, right: game && isTutorialScripted(game) ? tutorialBand() : 0, bottom: 0 }
  return (
    <>
      <GameTable {...tableBounds} margin={margin} verticalCenter>
        <TableDecor />
        <GameTableNavigation />
        <PanelsColumn />
        {process.env.NODE_ENV === 'development' && <DevToolsHub fabBottom="calc(5em)" />}
      </GameTable>
    </>
  )
}
