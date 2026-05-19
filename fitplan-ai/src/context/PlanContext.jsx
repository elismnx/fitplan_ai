import { createContext, useState, useContext } from 'react'

export const PlanContext = createContext(null)

export function PlanProvider({ children }) {
  const [userStats, setUserStats] = useState(null)
  const [plan, setPlan] = useState(null)
  const [weeklyProgress, setWeeklyProgress] = useState([])

  function addWeeklyEntry(entry) {
    setWeeklyProgress(prev => {
      const exists = prev.find(e => e.week === entry.week)
      if (exists) return prev.map(e => e.week === entry.week ? { ...e, ...entry } : e)
      return [...prev, entry]
    })
  }

  return (
    <PlanContext.Provider value={{
      userStats, setUserStats,
      plan, setPlan,
      weeklyProgress, setWeeklyProgress, addWeeklyEntry
    }}>
      {children}
    </PlanContext.Provider>
  )
}

export const usePlan = () => useContext(PlanContext)
