import { Element } from '@gamepark/elementis/material/Element'
import { elementColors } from './ElementColors'

/** Each corner of the screen, with the colour of its element: Water and Fire at the top, Earth and Air at the bottom */
const corners: [x: number, y: number, element: Element][] = [
  [0, 0, Element.Water],
  [100, 0, Element.Fire],
  [0, 100, Element.Earth],
  [100, 100, Element.Air]
]

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs>${corners
  .map(
    ([, , element]) =>
      `<radialGradient id="e${element}"><stop offset="0" stop-color="${elementColors[element]}" stop-opacity="0.55"/><stop offset="0.45" stop-color="${elementColors[element]}" stop-opacity="0.18"/><stop offset="1" stop-color="${elementColors[element]}" stop-opacity="0"/></radialGradient>`
  )
  .join('')}</defs><rect width="100" height="100" fill="black"/>${corners
  .map(([x, y, element]) => `<circle cx="${x}" cy="${y}" r="75" fill="url(#e${element})"/>`)
  .join('')}</svg>`

/**
 * The background of the game: black, and from each corner the colour of an element, darkening towards the centre (Ludo, 12/12/2026:
 * "dans chaque coin part d'une couleur pour aller vers le centre avec un dégradé qui s'assombrit"). It replaces the cover, whose title
 * the cards would hide (the title is printed beside them, TableDecor).
 */
// Its parentheses are encoded too: the theme puts it in an unquoted CSS url()
export const tableBackground = `data:image/svg+xml,${encodeURIComponent(svg).replace(/\(/g, '%28').replace(/\)/g, '%29')}`
