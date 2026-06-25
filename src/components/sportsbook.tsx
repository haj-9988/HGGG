"use client"

import { Radio } from "lucide-react"

import { BetSlipProvider } from "@/components/bet-slip-provider"
import { SiteHeader } from "@/components/site-header"
import { SportsSidebar } from "@/components/sports-sidebar"
import { EventCard } from "@/components/event-card"
import { PromoRail } from "@/components/promo-rail"
import { BetSlip } from "@/components/bet-slip"
import { liveEvents, upcomingEvents } from "@/lib/betting-data"

export function Sportsbook() {
  return (
    <BetSlipProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />

        <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-4 px-3 py-4 sm:px-4">
          {/* Left: sports navigation */}
          <aside className="hidden w-60 shrink-0 lg:block">
            <div className="sticky top-28 rounded-lg border border-border bg-sidebar">
              <SportsSidebar />
            </div>
          </aside>

          {/* Center: markets */}
          <main className="min-w-0 flex-1 space-y-6">
            <PromoRail />

            <section aria-labelledby="live-heading">
              <SectionHeading id="live-heading" title="Live In-Play" live />
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                {liveEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>

            <section aria-labelledby="upcoming-heading">
              <SectionHeading id="upcoming-heading" title="Popular · Upcoming" />
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          </main>

          {/* Right: bet slip */}
          <aside className="hidden w-80 shrink-0 xl:block">
            <div className="sticky top-28">
              <BetSlip />
            </div>
          </aside>
        </div>

        {/* Bet slip on smaller screens */}
        <div className="px-3 pb-6 xl:hidden">
          <div className="mx-auto w-full max-w-[1600px]">
            <BetSlip />
          </div>
        </div>

        <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">
          <p className="mx-auto max-w-2xl leading-relaxed">
            Greenline Bets is a fictional sportsbook UI study built for design and
            engineering demonstration. All teams, leagues, odds, and balances are mock
            data. It is not a real betting service and is not affiliated with any
            operator. 18+ — if gambling is a problem for you, seek help.
          </p>
        </footer>
      </div>
    </BetSlipProvider>
  )
}

function SectionHeading({
  id,
  title,
  live,
}: {
  id: string
  title: string
  live?: boolean
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {live ? <Radio className="size-4 animate-pulse text-destructive" aria-hidden /> : null}
      <h2 id={id} className="text-lg font-bold tracking-tight">
        {title}
      </h2>
    </div>
  )
}
