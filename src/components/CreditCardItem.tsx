import type { Card } from '../domain/types'

export function CreditCardItem({
  card,
  checked,
  onChange
}: { card: Card; checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <label className="block">
      <div className="border-2 border-black rounded-3xl bg-gray-50 p-6 cursor-pointer hover:bg-gray-100 transition-colors">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={checked}
            onChange={e => onChange(e.target.checked)}
            aria-label={`select ${card.name}`}
            className="mt-1 w-4 h-4"
          />
          <div className="flex-1">
            <div className="text-xl font-medium text-gray-700 mb-4">{card.name}</div>
            
            <div className="text-lg text-gray-800 mb-3">
              <span className="text-gray-600">Apr: </span>
              <span className="font-semibold">{card.apr}%</span>
            </div>
            
            <div className="text-lg text-gray-800 mb-3">
              <span className="text-gray-600">Balance Transfer Offer Duration: </span>
              <span className="font-semibold">{card.balanceTransferOfferDuration} months</span>
            </div>
            
            <div className="text-lg text-gray-800 mb-3">
              <span className="text-gray-600">Purchase Offer Duration: </span>
              <span className="font-semibold">{card.purchaseOfferDuration} months</span>
            </div>
            
            <div className="text-lg text-gray-800">
              <span className="text-gray-600">Credit Available: </span>
              <span className="font-semibold">£{card.creditAvailaible}</span>
            </div>
          </div>
        </div>
      </div>
    </label>
  )
}