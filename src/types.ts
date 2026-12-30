export interface WhiskyBottle {
  id: number
  title: string
  distillery: string
  bottler: string
  date_bought: string | null
  date_opened: string | null
  date_finished: string | null
  state: 'in' | 'open' | 'finished'
  image_sml: string
  image_lg: string
}

// "(none)" is the blog's term for "no distillery / bottler recorded": filterable, but never shown
export const isNamed = (name: string): boolean => !!name && name !== '(none)'
