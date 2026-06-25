"use client"

import { useState } from "react"
import {
  Activity,
  CircleDot,
  Flame,
  Gamepad2,
  Star,
  Trophy,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { sports } from "@/lib/betting-data"

const iconMap: Record<string, LucideIcon> = {
  soccer: CircleDot,
  basketball: CircleDot,
  tennis: CircleDot,
  football: Trophy,
  baseball: CircleDot,
  hockey: Activity,
  cricket: Trophy,
  golf: Flame,
  boxing: Flame,
  esports: Gamepad2,
}

export function SportsSidebar() {
  const [active, setActive] = useState("soccer")

  return (
    <nav aria-label="Sports" className="flex flex-col gap-1 p-2">
      <p className="px-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Top
      </p>
      <SidebarItem icon={Star} label="Favourites" badge="3" />
      <SidebarItem icon={Flame} label="In-Play Now" badge="LIVE" highlight />

      <p className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Sports A-Z
      </p>
      {sports.map((sport) => {
        const Icon = iconMap[sport.icon] ?? CircleDot
        return (
          <SidebarItem
            key={sport.id}
            icon={Icon}
            label={sport.name}
            badge={String(sport.count)}
            active={active === sport.id}
            onClick={() => setActive(sport.id)}
          />
        )
      })}
    </nav>
  )
}

function SidebarItem({
  icon: Icon,
  label,
  badge,
  active,
  highlight,
  onClick,
}: {
  icon: LucideIcon
  label: string
  badge?: string
  active?: boolean
  highlight?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center justify-between gap-2 rounded-md px-2 py-2 text-sm transition-colors",
        active
          ? "bg-secondary font-semibold text-foreground"
          : "text-sidebar-foreground hover:bg-secondary/60",
      )}
    >
      <span className="flex items-center gap-2.5 truncate">
        <Icon
          className={cn("size-4 shrink-0", highlight ? "text-destructive" : "text-primary")}
          aria-hidden
        />
        <span className="truncate">{label}</span>
      </span>
      {badge ? (
        <span
          className={cn(
            "shrink-0 rounded px-1.5 py-0.5 text-[0.65rem] font-semibold",
            highlight
              ? "bg-destructive/15 text-destructive"
              : "bg-secondary text-muted-foreground",
          )}
        >
          {badge}
        </span>
      ) : null}
    </button>
  )
}
