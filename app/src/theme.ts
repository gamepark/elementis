import { css } from '@emotion/react'
import { Element } from '@gamepark/elementis/material/Element'
import { elementColors } from './material/ElementColors'
import { tableBackground } from './material/TableBackground'

/** The colours of the game: the black of the cards, a night blue for the windows, the gold of the stars */
export const night = '#14141f'
export const nightLight = '#24243a'
export const nightLighter = '#1c1c2d'
export const starlight = '#f4efe4'
export const gold = '#f2b705'
export const goldLight = '#ffd34d'
export const goldDark = '#c48f00'

/** The 4 elements around a frame, as in the corners of the cards: Water, Fire, Air, Earth */
export const elementsGradient = `linear-gradient(135deg, ${elementColors[Element.Water]}, ${elementColors[Element.Fire]}, ${elementColors[Element.Air]}, ${elementColors[Element.Earth]})`

/** A frame in the colours of the 4 elements, around a night background */
export const elementsFrame = (background: string) => css`
  border: 0.3em solid transparent;
  background:
    linear-gradient(${background}, ${background}) padding-box,
    ${elementsGradient} border-box;
`

/**
 * The windows of the game on a night background in a frame of the 4 elements, as the black cards on the table (Ludo, 12/12/2026: "faire
 * le même type que Paneveggio", whose windows are parchment in a wooden frame). The background of the table: the colour of an element in
 * each corner (TableBackground).
 */
export const theme = {
  root: {
    background: {
      image: tableBackground,
      overlay: ''
    }
  },
  palette: {
    primary: gold,
    primaryHover: goldLight,
    primaryActive: goldDark,
    primaryLight: nightLight,
    primaryLighter: nightLighter,
    surface: night,
    onSurface: starlight,
    onSurfaceFocus: '#2e2e48',
    onSurfaceActive: '#3a3a5a',
    disabled: '#6e6e82'
  },
  dialog: {
    backgroundColor: night,
    color: starlight,
    container: css`
      ${elementsFrame(night)};
      box-shadow:
        0 0 1.2em 0.1em rgba(242, 183, 5, 0.25),
        0 0.4em 2em 0.6em rgba(0, 0, 0, 0.7);
    `,
    /**
     * On a screen held upright, the help of a card is laid out in a column: the card above, half as big, and its text below. Side by
     * side, the card alone was wider than a phone and the text was pushed off the screen (Ludo, 12/12/2026).
     */
    helpLayout: css`
      @media (max-aspect-ratio: 1/1) {
        flex-direction: column;
        align-items: stretch;
        gap: 2em;
        padding: 3em 2em;
        min-height: 0;
        > :first-child {
          align-self: center;
        }
        > :first-child > * {
          font-size: 5em;
        }
      }
    `
  },
  /**
   * On a screen held upright, the popups of the tutorial lie at the bottom, across the screen, in the band the table leaves free
   * (tutorialLayout), whatever the place and width the step gives them, and their text is a little smaller.
   */
  tutorial: {
    container: css`
      /* Landscape: beside the grid, the popup is moved left by usePopupBesideGrid, on top of the place the step gives it */
      translate: var(--elementis-popup-shift, 0px) 0;
      @media (max-aspect-ratio: 1/1) {
        translate: none;
        position: fixed;
        left: 1.5em;
        right: 1.5em;
        bottom: 1.5em;
        width: auto !important;
        transform: none !important;
      }
    `,
    content: css`
      @media (max-aspect-ratio: 1/1) {
        font-size: calc(2.2em * var(--gp-scale));
      }
      /* A phone: smaller still, so that a long popup on its narrow lines does not cover the Help cards below the grid */
      @media (max-aspect-ratio: 3/5) {
        font-size: calc(1.9em * var(--gp-scale));
      }
    `
  },
  timeStats: {
    thinkBackground: nightLight,
    waitBackground: '#3a3a5a'
  },
  header: {
    /**
     * The text stays clear of the buttons of the framework: 1 button on the left (8em), 2 on the right (full screen and menu, 15em).
     * The bar of the framework keeps 10em on each side: on a phone, the text went under the buttons on the right.
     */
    bar: css`
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 16em 0 9em;
      h1 {
        font-size: calc(3.4em * var(--header-fit, 1));
        line-height: 1.2;
        margin: 0;
        max-width: 100%;
        white-space: normal;
        text-wrap: balance;
      }
    `
  }
}
