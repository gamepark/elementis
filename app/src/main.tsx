import { ElementisOptionsSpecV2 } from '@gamepark/elementis/ElementisOptions'
import { ElementisRules } from '@gamepark/elementis/ElementisRules'
import { ElementisSetup } from '@gamepark/elementis/ElementisSetup'
import { GameProvider } from '@gamepark/react-game'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import { ElementisHistory } from './history/ElementisHistory'
import { Locators } from './locators/Locators'
import { Material } from './material/Material'
import { tableBackground } from './material/TableBackground'
import { ElementisScoring } from './scoring/ElementisScoring'
import { Tutorial } from './tutorial/Tutorial'

/** The background of the 4 elements instead of the cover, without the dark overlay of the default theme */
const theme = { root: { background: { image: tableBackground, overlay: '' } } }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="elementis"
      Rules={ElementisRules}
      optionsSpec={ElementisOptionsSpecV2}
      GameSetup={ElementisSetup}
      material={Material}
      locators={Locators}
      animations={gameAnimations}
      tutorial={new Tutorial()}
      scoring={new ElementisScoring()}
      logs={new ElementisHistory()}
      theme={theme}
    >
      <App />
    </GameProvider>
  </StrictMode>
)
