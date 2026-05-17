import { createContext, useState, useContext } from 'react';

export const PlanContext = createContext(null);

export const PlanProvider = ({ children }) => {
  const [userStats, setUserStats] = useState(null);
  const [plan, setPlan] = useState(null);

  return (
    <PlanContext.Provider value={{ userStats, setUserStats, plan, setPlan }}>
      {children}
    </PlanContext.Provider>
  );
};

export const usePlan = () => useContext(PlanContext);
