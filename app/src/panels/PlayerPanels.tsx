import { css } from '@emotion/react'
import { StyledPlayerPanel, usePlayers } from '@gamepark/react-game'
import PanelBackground from '../images/panel-background.webp'

/** The panels of the players, on the art of the box, in their column on the table (PanelsColumn). */
export const PlayerPanels = () => {
  const players = usePlayers<number>({ sortFromMe: true })
  return (
    <>
      {players.map((player) => (
        <StyledPlayerPanel key={player.id} player={player} css={panelCss} activeRing backgroundImage={PanelBackground} />
      ))}
    </>
  )
}

/** In the column of the panels (PanelsColumn) */
const panelCss = css`
  position: relative;
  width: 100%;
`
