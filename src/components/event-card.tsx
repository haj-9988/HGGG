import { Clock, Radio } from "lucide-react"

import { OddsButton } from "@/components/odds-button"
import type { MatchEvent } from "@/lib/betting-data"

export function EventCard({ event }: { event: MatchEvent }) {
  const market = event.markets[0]
  const eventLabel = `${event.home} v ${event.away}`

  return (
    <article className="rounded-lg border border-border bg-card p-3">
      <header className="mb-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate font-medium">{event.league}</span>
        {event.live ? (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-destructive/15 px-2 py-0.5 font-semibold text-destructive">
            <Radio className="size-3 animate-pulse" aria-hidden />
            {event.minute ? `${event.minute}'` : "LIVE"}
          </span>
        ) : (
          <span className="flex shrink-0 items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {event.startsIn}
          </span>
        )}
      </header>

      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <Team name={event.home} score={event.scoreHome} live={event.live} />
          <Team name={event.away} score={event.scoreAway} live={event.live} />
        </div>
      </div>

      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${market.outcomes.length}, minmax(0, 1fr))` }}>
        {market.outcomes.map((outcome) => (
          <OddsButton
            key={outcome.id}
            eventId={event.id}
            event={eventLabel}
            market={market.name}
            outcome={outcome}
            hint={outcome.label}
          />
        ))}
      </div>
    </article>
  )
}

function Team({
  name,
  score,
  live,
}: {
  name: string
  score?: number
  live?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="truncate text-sm font-medium text-foreground">{name}</span>
      {live && typeof score === "number" ? (
        <span className="shrink-0 rounded bg-secondary px-1.5 text-sm font-bold tabular-nums text-accent">
          {score}
        </span>
      ) : null}
    </div>
  )
}
