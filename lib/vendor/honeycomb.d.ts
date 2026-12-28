/** Types for honeycomb.js (the page wall motion, used as supplied). */
export type Honeycomb = {
  filter(test: (i: number) => boolean): void
  play(v: boolean): void
  readonly playing: boolean
  destroy(): void
}
export function honeycomb(
  root: HTMLElement,
  options?: { across?: number; acrossPhone?: number; stretch?: number; onFocus?: (i: number, user: boolean) => void },
): Honeycomb
