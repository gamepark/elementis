/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import { GRID_SIZE } from '@gamepark/elementis/material/Grid'
import { Location } from '@gamepark/rules-api'
import { ReactNode, useId } from 'react'
import { arrowSize, cardPitch } from '../locators/TableLayout'
import { markArea, TutorialMark } from './TutorialMark'
import { forbiddenColor, gold, outline } from './tutorialColors'

/**
 * What a tutorial mark draws (see TutorialMark): nothing for cards outlined, or the arrows of a move. The drawings are in cm, the
 * unit of the table.
 */
export const TutorialMarkContent = ({ location }: { location: Location }) => {
  const { width, height } = markArea(location)
  switch (location.id) {
    case TutorialMark.Swap:
      return <Swap width={width} height={height} />
    case TutorialMark.ForbiddenSwap:
      return <Swap width={width} height={height} forbidden />
    case TutorialMark.PushFromRight:
      return <PushFromRight width={width} height={height} hole={location.x ?? 0} />
    default:
      return null
  }
}

type Size = { width: number; height: number }

/** An SVG drawn in cm over the whole mark, with an arrow head of each colour to put at the end of its lines */
const Drawing = ({ width, height, children }: Size & { children: (head: string, forbiddenHead: string) => ReactNode }) => {
  const id = useId()
  return (
    <svg css={[drawing, glowing]} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        {[gold, forbiddenColor].map((color, index) => (
          <marker key={color} id={id + index} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={color} stroke={outline} strokeWidth="1" />
          </marker>
        ))}
      </defs>
      {children(`url(#${id}0)`, `url(#${id}1)`)}
    </svg>
  )
}

const Arrow = ({ d, head, both, color = gold }: { d: string; head: string; both?: boolean; color?: string }) => (
  <>
    <path d={d} fill="none" stroke={outline} strokeWidth={0.34} strokeLinecap="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={0.2} strokeLinecap="round" markerEnd={head} markerStart={both ? head : undefined} />
  </>
)

/** How far from the centre of a card its arrows start or end */
const inset = 0.9

/**
 * 2 cards that swap: an arrow with a head at each end, from the centre of one to the centre of the other. Forbidden, it is red and
 * crossed out (two cards of the same element, or the inverse of the last move).
 */
const Swap = ({ width, height, forbidden }: Size & { forbidden?: boolean }) => {
  const vertical = height > width
  const d = vertical ? `M ${width / 2} ${inset} V ${height - inset}` : `M ${inset} ${height / 2} H ${width - inset}`
  const cross = 0.55
  const cx = width / 2
  const cy = height / 2
  const crossPath = `M ${cx - cross} ${cy - cross} L ${cx + cross} ${cy + cross} M ${cx + cross} ${cy - cross} L ${cx - cross} ${cy + cross}`
  return (
    <Drawing width={width} height={height}>
      {(head, forbiddenHead) => (
        <>
          <Arrow d={d} head={forbidden ? forbiddenHead : head} color={forbidden ? forbiddenColor : gold} both />
          {forbidden && (
            <>
              <path d={crossPath} stroke={outline} strokeWidth={0.5} strokeLinecap="round" />
              <path d={crossPath} stroke={forbiddenColor} strokeWidth={0.3} strokeLinecap="round" />
            </>
          )}
        </>
      )}
    </Drawing>
  )
}

/**
 * P-7 from the right: the played card comes in at the end of the row, and the card that was there slides one cell towards the hole.
 * The hole is at the left end of the mark, the entry arrow at its right end.
 */
const PushFromRight = ({ width, height, hole }: Size & { hole: number }) => {
  const y = height / 2
  const lastCard = (GRID_SIZE - 1 - hole) * cardPitch
  return (
    <Drawing width={width} height={height}>
      {(head) => (
        <>
          <Arrow d={`M ${width - arrowSize / 2 - 0.2} ${y} H ${lastCard + inset}`} head={head} />
          <Arrow d={`M ${lastCard - inset} ${y} H ${inset}`} head={head} />
        </>
      )}
    </Drawing>
  )
}

const drawing = css`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
`

/** Arrows that shine, to be seen at once on the dark cards */
const glowing = css`
  filter: drop-shadow(0 0 0.1em #fff8d0) drop-shadow(0 0 0.25em ${gold});
`
