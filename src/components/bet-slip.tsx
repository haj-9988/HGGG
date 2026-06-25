"use client"

import { Receipt, Trash2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useBetSlip } from "@/components/bet-slip-provider"

export function BetSlip() {
  const {
    selections,
    stake,
    setStake,
    removeSelection,
    clear,
    combinedOdds,
    potentialReturn,
  } = useBetSlip()

  const isAcca = selections.length > 1

  return (
    <section
      aria-label="Bet slip"
      className="flex flex-col overflow-hidden rounded-lg border border-border bg-card"
    >
      <header className="flex items-center justify-between border-b border-border bg-secondary/50 px-3 py-2.5">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <Receipt className="size-4 text-primary" aria-hidden />
          Bet Slip
          {selections.length ? (
            <span className="grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {selections.length}
            </span>
          ) : null}
        </h2>
        {selections.length ? (
          <button
            type="button"
            onClick={clear}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-3.5" aria-hidden />
            Clear
          </button>
        ) : null}
      </header>

      {selections.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
          <Receipt className="size-8 text-muted-foreground/50" aria-hidden />
          <p className="text-sm font-medium">Your bet slip is empty</p>
          <p className="text-xs text-muted-foreground">
            Tap the odds on any market to add a selection.
          </p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-border">
            {selections.map((s) => (
              <li key={s.id} className="flex items-start gap-2 px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{s.outcome}</p>
                  <p className="truncate text-xs text-muted-foreground">{s.market}</p>
                  <p className="truncate text-xs text-muted-foreground">{s.event}</p>
                </div>
                <span className="shrink-0 text-sm font-bold tabular-nums text-accent">
                  {s.odds.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => removeSelection(s.id)}
                  aria-label={`Remove ${s.outcome}`}
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t border-border p-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {isAcca ? "Accumulator stake" : "Stake"}
              </span>
              <div className="flex items-center rounded-md border border-border bg-secondary focus-within:border-primary">
                <span className="pl-3 text-sm text-muted-foreground">$</span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  inputMode="decimal"
                  value={stake}
                  onChange={(e) => setStake(Math.max(0, Number(e.target.value)))}
                  className="h-9 w-full bg-transparent px-2 text-sm font-semibold tabular-nums outline-none"
                  aria-label="Stake amount"
                />
              </div>
            </label>

            <div className="space-y-1 text-sm">
              {isAcca ? (
                <Row label={`Total odds (${selections.length} legs)`} value={combinedOdds.toFixed(2)} />
              ) : null}
              <Row
                label="Potential return"
                value={`$${potentialReturn.toFixed(2)}`}
                emphasize
              />
            </div>

            <Button className="w-full" size="lg" disabled={stake <= 0}>
              Place Bet · ${stake.toFixed(2)}
            </Button>
            <p className="text-center text-[0.7rem] leading-relaxed text-muted-foreground">
              Demo UI only — no real wagers are placed. 18+. Please gamble responsibly.
            </p>
          </div>
        </>
      )}
    </section>
  )
}

function Row({
  label,
  value,
  emphasize,
}: {
  label: string
  value: string
  emphasize?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={
          emphasize ? "font-bold tabular-nums text-accent" : "font-semibold tabular-nums"
        }
      >
        {value}
      </span>
    </div>
  )
}
