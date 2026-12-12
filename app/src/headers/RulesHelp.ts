import { RuleId } from '@gamepark/elementis/rules/RuleId'
import { ComponentType, createElement } from 'react'
import { RuleHelp } from './RuleHelp'

/** A help page: the name of its texts and its number of paragraphs (see RuleHelp). */
const page = (name: string, paragraphs: number): ComponentType<{ close: () => void }> => {
  const Page = () => createElement(RuleHelp, { name, paragraphs })
  Page.displayName = `RuleHelp(${name})`
  return Page
}

/** The help of each step of the turn [R-4], opened with the "?" the framework adds to the header. */
export const RulesHelp: Record<number, ComponentType<{ close: () => void }>> = {
  [RuleId.FlipCard]: page('flip', 3),
  [RuleId.ApplyPower]: page('power', 4)
}
