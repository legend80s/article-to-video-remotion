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

interface IMilestone {
  year: number
  month: number
  day: number
  event: string
  eventDetails?: string
  reference?: string
}

export const ohMyOpencodeMilestones: IMilestone[] = []
