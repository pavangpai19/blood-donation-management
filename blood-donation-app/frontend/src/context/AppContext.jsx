import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const INITIAL_STATS = {
  totalDonors: 4821,
  bloodUnits: 12403,
  livesSaved: 9240,
  hospitals: 87,
};

export function AppProvider({ children }) {
  const [stats, setStats] = useState(INITIAL_STATS);
  const [pulse, setPulse] = useState(false);

  // Request modal state
  const [reqTarget, setReqTarget] = useState(null);
  const [reqType, setReqType] = useState(null);

  // Form states
  const [donorForm, setDonorForm] = useState({
    name: '', age: '', blood: 'A+', phone: '', email: '',
    address: '', weight: '', lastDonated: '', medical: '', consent: false,
  });

  const [submitted, setSubmitted] = useState(null);

  // Live stats ticker
  useEffect(() => {
    const t = setInterval(() => {
      setStats((s) => ({
        ...s,
        totalDonors: s.totalDonors + Math.floor(Math.random() * 2),
        bloodUnits: s.bloodUnits + Math.floor(Math.random() * 3) - 1,
        livesSaved: s.livesSaved + (Math.random() > 0.8 ? 1 : 0),
      }));
      setPulse((p) => !p);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const openRequest = (target, type) => {
    setReqTarget(target);
    setReqType(type);
  };

  const closeRequest = () => {
    setReqTarget(null);
    setReqType(null);
  };

  const value = {
    stats,
    pulse,
    reqTarget,
    reqType,
    openRequest,
    closeRequest,
    donorForm,
    setDonorForm,

    submitted,
    setSubmitted,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
