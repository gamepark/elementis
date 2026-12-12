import { Element } from '@gamepark/elementis/material/Element'
import { ElementIcon } from './ElementIcon'

/** The components of the texts: `<bold>`, `<italic>`, and the icons `<water/>`, `<fire/>`, `<earth/>`, `<air/>` in the translations */
export const gameTextComponents = {
  bold: <strong />,
  italic: <em />,
  water: <ElementIcon element={Element.Water} />,
  fire: <ElementIcon element={Element.Fire} />,
  earth: <ElementIcon element={Element.Earth} />,
  air: <ElementIcon element={Element.Air} />
}
