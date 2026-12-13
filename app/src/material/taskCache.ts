/**
 * A value kept until the end of the current task, for the same state of the game. While the table is drawn, every card asks for the
 * same value: the state does not change during the drawing, so it is computed once, without even comparing the whole state. A new
 * task (the next drawing, after a move) computes it again: the state can change in place between two drawings.
 */
export const taskCache = <T>() => {
  let cache: { keys: unknown[]; value: T } | undefined
  return (keys: unknown[], compute: () => T): T => {
    if (cache && cache.keys.length === keys.length && cache.keys.every((key, i) => key === keys[i])) return cache.value
    if (!cache) queueMicrotask(() => (cache = undefined))
    const value = compute()
    cache = { keys, value }
    return value
  }
}
