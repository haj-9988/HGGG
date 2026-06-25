"use client"

import { useState } from "react"
import { Menu, Search, User, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = ["Sports", "In-Play", "Bet Builder", "Promotions", "Casino", "Stats"]

export function SiteHeader() {
  const [activeNav, setActiveNav] = useState("Sports")

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-popover/95 backdrop-blur">
      <div className="flex h-14 items-center gap-3 px-3 sm:px-4">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu />
        </Button>

        <a href="/" className="flex items-center gap-2" aria-label="Greenline Bets home">
          <span className="grid size-8 place-items-center rounded-md bg-primary font-bold text-primary-foreground">
            G
          </span>
          <span className="hidden text-lg font-bold tracking-tight sm:inline">
            Greenline<span className="text-primary">Bets</span>
          </span>
        </a>

        <div className="relative ml-2 hidden flex-1 max-w-md items-center md:flex">
          <Search className="absolute left-3 size-4 text-muted-foreground" aria-hidden />
          <input
            type="search"
            placeholder="Search events, teams, markets"
            aria-label="Search"
            className="h-9 w-full rounded-md border border-border bg-secondary pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 sm:flex">
            <Wallet className="size-4 text-accent" aria-hidden />
            <span className="text-sm font-semibold tabular-nums">$250.00</span>
          </div>
          <Button variant="secondary" size="sm" className="gap-1.5">
            <User className="size-4" />
            <span className="hidden sm:inline">Account</span>
          </Button>
          <Button size="sm">Deposit</Button>
        </div>
      </div>

      <nav
        aria-label="Primary"
        className="flex items-center gap-1 overflow-x-auto border-t border-border px-2 sm:px-3"
      >
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setActiveNav(item)}
            aria-current={activeNav === item ? "page" : undefined}
            className={cn(
              "relative whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors",
              activeNav === item
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item}
            {activeNav === item ? (
              <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" />
            ) : null}
          </button>
        ))}
      </nav>
    </header>
  )
}
