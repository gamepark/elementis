import { ElementisOptionsSpecV2 } from '@gamepark/elementis/ElementisOptions'
import { ElementisRules } from '@gamepark/elementis/ElementisRules'
import { ElementisSetup } from '@gamepark/elementis/ElementisSetup'
import { GameProvider } from '@gamepark/react-game'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import { RulesHelp } from './headers/RulesHelp'
import { ElementisHistory } from './history/ElementisHistory'
import { Locators } from './locators/Locators'
import { Material, materialI18n } from './material/Material'
import { ElementisScoring } from './scoring/ElementisScoring'
import { theme } from './theme'
import { getTutorial } from './tutorial/tutorialInstance'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="elementis"
      Rules={ElementisRules}
      optionsSpec={ElementisOptionsSpecV2}
      GameSetup={ElementisSetup}
      material={Material}
      materialI18n={materialI18n}
      locators={Locators}
      animations={gameAnimations}
      tutorial={getTutorial()}
      scoring={new ElementisScoring()}
      logs={new ElementisHistory()}
      theme={theme}
      orientation="any"
      rulesHelp={RulesHelp}
    >
      <App />
    </GameProvider>
  </StrictMode>
)
