import { Tutorial } from './Tutorial'

let instance: Tutorial | undefined

/**
 * The tutorial of the game, created once: the one given to the framework (main.tsx) is also the one whose steps the table reads, to
 * light the cards and the panel of the zones. Created on first use: Tutorial imports the modules that read it.
 */
export const getTutorial = () => (instance ??= new Tutorial())
