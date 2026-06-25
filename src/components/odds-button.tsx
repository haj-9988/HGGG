"use client"

import { ArrowDown, ArrowUp } from "lucide-react"

import { cn } from "@/lib/utils"
import { useBetSlip, type Selection } from "@/components/bet-slip-provider"
import type { Outcome } from "@/lib/betting-data"

type OddsButtonProps = {
  eventId: string
  event: string
  market: string
  outcome: Outcome
  hint?: string
}

export function OddsButton({ eventId, event, market, outcome, hint }: OddsButtonProps) {
  const { toggleSelection, isSelected } = useBetSlip()
  const selectionId = `${eventId}:${market}:${outcome.id}`
  const active = isSelected(selectionId)

  const selection: Selection = {
    id: selectionId,
    eventId,
    event,
    market,
    outcome: hint ?? outcome.label,
    odds: outcome.odds,
  }

  return (
    <button
      type="button"
      onClick={() => toggleSelection(selection)}
      aria-pressed={active}
      className={cn(
        "flex h-11 flex-col items-center justify-center rounded-md border text-sm font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-secondary text-foreground hover:border-primary/60 hover:bg-secondary/70",
      )}
    >
      {hint ? (
        <span className="text-[0.65rem] font-medium uppercase tracking-wide opacity-70">
          {hint}
        </span>
      ) : null}
      <span className="flex items-center gap-1 tabular-nums">
        {outcome.odds.toFixed(2)}
        {outcome.trend === "up" ? (
          <ArrowUp className="size-3 text-accent" aria-label="odds rising" />
        ) : outcome.trend === "down" ? (
          <ArrowDown className="size-3 text-destructive" aria-label="odds falling" />
        ) : null}
      </span>
    </button>
  )
}
