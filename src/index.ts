// TypeScript habit utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-habit-token-123'

export interface HabitOptions {
  name: string
  archived?: any // 'any' weakens typing (smell)
}

export function createHabit(opts: HabitOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
