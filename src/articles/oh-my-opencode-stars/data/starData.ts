import rawData from "../../star-data/code-yeongyu_oh-my-openagent-stars-history.js"

export interface DailyStarData {
  date: string
  year: number
  month: number
  day: number
  stars: number
  dailyGrowth: number
}

const parseDate = (dateStr: string) => {
  const [day, monthStr, year] = dateStr.split("-")
  return { year: Number(year), month: Number(monthStr), day: Number(day) }
}

export const ohMyOpencodeStarsDaily: DailyStarData[] = rawData.map(
  ([dateStr, dailyGrowth, stars]: [string, number, number]) => {
    const { year, month, day } = parseDate(dateStr)
    return { date: dateStr, year, month, day, dailyGrowth, stars }
  },
)

export const highestPeak: DailyStarData = [...ohMyOpencodeStarsDaily].sort(
  (a, b) => b.dailyGrowth - a.dailyGrowth,
)[0]

export const firstPeakOver800: DailyStarData = [...ohMyOpencodeStarsDaily]
  .filter((d) => d.dailyGrowth > 800)
  .sort((a, b) => {
    const dateA = new Date(a.year, a.month - 1, a.day).getTime()
    const dateB = new Date(b.year, b.month - 1, b.day).getTime()
    return dateA - dateB
  })[0]

interface IMilestone {
  year: number
  month: number
  day: number
  event: string
  eventDetails?: string
  reference?: string
}

export const ohMyOpencodeMilestones: IMilestone[] = []
