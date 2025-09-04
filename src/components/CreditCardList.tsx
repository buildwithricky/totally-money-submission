import { useState, useMemo } from 'react'
import type { Card } from '../domain/types'
import { CreditCardItem } from './CreditCardItem'

function CreditCardList({ cards }: { cards: Card[] }) {
  const [selected, setSelected] = useState<Record<string, boolean>>({})

  const total = useMemo(
    () => cards.filter(c => selected[c.id]).reduce((sum, c) => sum + c.creditAvailaible, 0),
    [selected, cards]
  )

  return (
    <div className="space-y-4">
      {cards.map(c => (
        <CreditCardItem
          key={c.id}
          card={c}
          checked={!!selected[c.id]}
          onChange={(next) => setSelected(s => ({ ...s, [c.id]: next }))}
        />
      ))}

      <div aria-live="polite" className="mt-4">
        <strong>Total credit:</strong> £{total}
      </div>
    </div>
  )
}


export default CreditCardList