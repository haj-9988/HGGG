export type Sport = {
  id: string
  name: string
  icon: string
  count: number
}

export type Outcome = {
  id: string
  label: string
  odds: number
  trend?: "up" | "down"
}

export type Market = {
  id: string
  name: string
  outcomes: Outcome[]
}

export type MatchEvent = {
  id: string
  league: string
  sport: string
  home: string
  away: string
  startsIn?: string
  live?: boolean
  minute?: number
  scoreHome?: number
  scoreAway?: number
  markets: Market[]
}

export const sports: Sport[] = [
  { id: "soccer", name: "Soccer", icon: "soccer", count: 248 },
  { id: "basketball", name: "Basketball", icon: "basketball", count: 96 },
  { id: "tennis", name: "Tennis", icon: "tennis", count: 134 },
  { id: "americanfootball", name: "Am. Football", icon: "football", count: 41 },
  { id: "baseball", name: "Baseball", icon: "baseball", count: 58 },
  { id: "icehockey", name: "Ice Hockey", icon: "hockey", count: 72 },
  { id: "cricket", name: "Cricket", icon: "cricket", count: 19 },
  { id: "golf", name: "Golf", icon: "golf", count: 12 },
  { id: "boxing", name: "Boxing / MMA", icon: "boxing", count: 8 },
  { id: "esports", name: "Esports", icon: "esports", count: 63 },
]

const matchOdds = (h: number, d: number, a: number): Market => ({
  id: "1x2",
  name: "Match Result",
  outcomes: [
    { id: "h", label: "1", odds: h },
    { id: "d", label: "X", odds: d },
    { id: "a", label: "2", odds: a },
  ],
})

export const liveEvents: MatchEvent[] = [
  {
    id: "lv1",
    league: "Premier League",
    sport: "Soccer",
    home: "North End",
    away: "Riverside",
    live: true,
    minute: 67,
    scoreHome: 2,
    scoreAway: 1,
    markets: [matchOdds(1.72, 3.9, 4.8)],
  },
  {
    id: "lv2",
    league: "La Liga",
    sport: "Soccer",
    home: "Costa FC",
    away: "Real Monte",
    live: true,
    minute: 34,
    scoreHome: 0,
    scoreAway: 0,
    markets: [matchOdds(2.45, 3.1, 2.9)],
  },
  {
    id: "lv3",
    league: "NBA",
    sport: "Basketball",
    home: "City Hawks",
    away: "Bay Kings",
    live: true,
    minute: 0,
    scoreHome: 88,
    scoreAway: 84,
    markets: [
      {
        id: "ml",
        name: "Money Line",
        outcomes: [
          { id: "h", label: "1", odds: 1.55 },
          { id: "a", label: "2", odds: 2.5 },
        ],
      },
    ],
  },
  {
    id: "lv4",
    league: "ATP Masters",
    sport: "Tennis",
    home: "L. Hartman",
    away: "D. Petrov",
    live: true,
    minute: 0,
    scoreHome: 1,
    scoreAway: 0,
    markets: [
      {
        id: "ml",
        name: "Match Winner",
        outcomes: [
          { id: "h", label: "1", odds: 1.33, trend: "down" },
          { id: "a", label: "2", odds: 3.4, trend: "up" },
        ],
      },
    ],
  },
]

export const upcomingEvents: MatchEvent[] = [
  {
    id: "up1",
    league: "Premier League",
    sport: "Soccer",
    home: "Highbury United",
    away: "Dock City",
    startsIn: "Today 19:45",
    markets: [matchOdds(2.1, 3.4, 3.3)],
  },
  {
    id: "up2",
    league: "Serie A",
    sport: "Soccer",
    home: "Verona Nord",
    away: "Lazio Sud",
    startsIn: "Today 20:00",
    markets: [matchOdds(1.95, 3.5, 3.8)],
  },
  {
    id: "up3",
    league: "Bundesliga",
    sport: "Soccer",
    home: "Rheinsport",
    away: "Münch FC",
    startsIn: "Tomorrow 15:30",
    markets: [matchOdds(2.8, 3.6, 2.35)],
  },
  {
    id: "up4",
    league: "Champions League",
    sport: "Soccer",
    home: "Atlético Bay",
    away: "Northgate",
    startsIn: "Tomorrow 21:00",
    markets: [matchOdds(2.25, 3.3, 3.05)],
  },
  {
    id: "up5",
    league: "NFL",
    sport: "Am. Football",
    home: "Metro Stallions",
    away: "Coastal Sharks",
    startsIn: "Sun 18:00",
    markets: [
      {
        id: "ml",
        name: "Money Line",
        outcomes: [
          { id: "h", label: "1", odds: 1.65 },
          { id: "a", label: "2", odds: 2.3 },
        ],
      },
    ],
  },
]

export const promos = [
  {
    id: "p1",
    title: "Acca Boost",
    body: "Add 5+ legs and boost your soccer accumulator by up to 70%.",
    tag: "Soccer",
  },
  {
    id: "p2",
    title: "Bet Builder",
    body: "Combine multiple markets from the same match into one bet.",
    tag: "All Sports",
  },
  {
    id: "p3",
    title: "Early Payout",
    body: "Lead by 2 goals and we pay you out, even if the game turns.",
    tag: "Live",
  },
]
