"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

export type Selection = {
  id: string
  eventId: string
  event: string
  market: string
  outcome: string
  odds: number
}

type BetSlipContextValue = {
  selections: Selection[]
  stake: number
  setStake: (value: number) => void
  toggleSelection: (selection: Selection) => void
  removeSelection: (id: string) => void
  clear: () => void
  isSelected: (id: string) => boolean
  combinedOdds: number
  potentialReturn: number
}

const BetSlipContext = createContext<BetSlipContextValue | null>(null)

export function BetSlipProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<Selection[]>([])
  const [stake, setStake] = useState<number>(10)

  const toggleSelection = (selection: Selection) => {
    setSelections((prev) => {
      const exists = prev.some((s) => s.id === selection.id)
      if (exists) return prev.filter((s) => s.id !== selection.id)
      // Only one selection per event (replace existing pick for that match)
      const withoutSameEvent = prev.filter((s) => s.eventId !== selection.eventId)
      return [...withoutSameEvent, selection]
    })
  }

  const removeSelection = (id: string) =>
    setSelections((prev) => prev.filter((s) => s.id !== id))

  const clear = () => setSelections([])

  const isSelected = (id: string) => selections.some((s) => s.id === id)

  const combinedOdds = useMemo(
    () => selections.reduce((acc, s) => acc * s.odds, 1),
    [selections],
  )

  const potentialReturn = useMemo(
    () => (selections.length ? combinedOdds * stake : 0),
    [combinedOdds, stake, selections.length],
  )

  const value: BetSlipContextValue = {
    selections,
    stake,
    setStake,
    toggleSelection,
    removeSelection,
    clear,
    isSelected,
    combinedOdds,
    potentialReturn,
  }

  return <BetSlipContext.Provider value={value}>{children}</BetSlipContext.Provider>
}

export function useBetSlip() {
  const ctx = useContext(BetSlipContext)
  if (!ctx) throw new Error("useBetSlip must be used within BetSlipProvider")
  return ctx
}
