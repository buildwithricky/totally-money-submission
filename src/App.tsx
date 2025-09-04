import { useState } from 'react'
import { UserForm } from './components/UserForm'
import { useEligibility } from './hooks/eligibility/useEligibility'
import CreditCardList from './components/CreditCardList'
import type { UserInput } from './domain/types'

export default function App() {
  const [user, setUser] = useState<UserInput | null>(null)
  const cards = useEligibility(user)

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Totally Money Submission</h1>
      <UserForm onSubmit={setUser} />

      {user && (
        <>
          <h2 className="text-xl font-semibold mt-8 mb-2">Eligible cards</h2>
          <CreditCardList cards={cards} />
        </>
      )}
    </main>
  )
}
