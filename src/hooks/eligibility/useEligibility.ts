import { useMemo } from 'react'
import { CARDS } from '../../domain/card'
import { eligibleCardIds } from '../../domain/rules'
import type { UserInput } from '../../domain/types'

export function useEligibility(user: UserInput | null) {
  const eligible = useMemo(() => {
    if (!user) return []
    const ids = eligibleCardIds(user)
    return CARDS.filter(c => ids.includes(c.id))
  }, [user])

  return eligible
}
