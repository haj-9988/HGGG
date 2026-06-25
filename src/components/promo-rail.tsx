import { ChevronRight } from "lucide-react"

import { promos } from "@/lib/betting-data"

export function PromoRail() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {promos.map((promo) => (
        <article
          key={promo.id}
          className="group relative overflow-hidden rounded-lg border border-border bg-gradient-to-br from-secondary to-card p-4"
        >
          <span className="mb-2 inline-block rounded-full bg-primary/15 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-primary">
            {promo.tag}
          </span>
          <h3 className="text-base font-bold">{promo.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{promo.body}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
            Opt in
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </article>
      ))}
    </div>
  )
}
