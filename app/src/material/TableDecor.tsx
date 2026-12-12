import { css, keyframes } from '@emotion/react'
import star from '../images/decor/star.webp'
import title from '../images/decor/title.webp'
import { decorPrints, tableBounds } from '../locators/TableLayout'

/**
 * The decoration of the table, on the background of the 4 elements (TableBackground), around the cards (Ludo, 12/12/2026): the title
 * as printed on the rules in the top left corner, and 3 shining stars. The images come from the rules and the cover
 * (scripts/convert-decor.mjs). Placed in cm, like the cards, behind them.
 */
export const TableDecor = () => {
  const { title: titlePrint, stars } = decorPrints()
  return (
    <div css={decorCss}>
      <Print image={title} {...titlePrint} />
      {stars.map((print, i) => (
        <Print key={i} image={star} {...print} twinkle={[0, 1.3, 2.4][i]} />
      ))}
    </div>
  )
}

type PrintProps = { image: string; x: number; y: number; width: number; twinkle?: number }

/** An image centred on (x, y) in the coordinates of the table; a star twinkles, starting after `twinkle` seconds */
const Print = ({ image, x, y, width, twinkle }: PrintProps) => {
  const { xMin, yMin } = tableBounds()
  return (
    <img
      src={image}
      alt=""
      css={[printCss, twinkle !== undefined && twinkleCss]}
      style={{
        left: `${x - xMin}em`, top: `${y - yMin}em`, width: `${width}em`,
        animationDelay: `${twinkle ?? 0}s`
      }}
    />
  )
}

const decorCss = css`
  position: absolute;
  inset: 0;
  transform: translateZ(-0.1em);
  pointer-events: none;
`

const printCss = css`
  position: absolute;
  transform: translate(-50%, -50%);
`


/** The stars shine softly, each at its own time */
const shine = keyframes`
  0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(0.85) rotate(0deg); }
  50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1) rotate(8deg); }
`
const twinkleCss = css`
  animation: ${shine} 3.6s ease-in-out infinite;
  /* Its halo, cut by the crop, fades out before the edges of the image */
  mask-image: radial-gradient(circle at 50% 50%, black 30%, transparent 62%);
`
