import { css } from '@emotion/react'
import { Element } from '@gamepark/elementis/material/Element'
import { Power } from '@gamepark/elementis/material/Power'
import { elementImage } from '../images/Images'

/** A small Element card, after the name of its element in a text: its colours tell the element at once */
export const ElementIcon = ({ element }: { element: Element }) => <img src={elementImage(element, Power.AdjacentSwap)} alt="" css={icon} />

const icon = css`
  height: 1.5em;
  width: 1.5em;
  margin: 0 0.15em;
  vertical-align: middle;
  border-radius: 0.15em;
  box-shadow: 0 0 0.15em rgba(0, 0, 0, 0.6);
`
