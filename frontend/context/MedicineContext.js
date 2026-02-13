import React, { createContext, useContext, useState, useEffect } from 'react';

const MedicineContext = createContext(null);

const DEFAULT_MEDICINES = [
  { id: 1, name: 'Acarbose', dose: '50mg', icon: '💊', color: '#E8D7FF', time: '05:30', frequency: 'Every day' },
  { id: 2, name: 'Benefix', dose: '10mg', icon: '💉', color: '#D7F0FF', time: '10:30', frequency: 'Every day' },
  { id: 3, name: 'Calcium Chloride', dose: '50mg', icon: '💊', color: '#FFE8E8', time: '13:00', frequency: 'Every week' },
  { id: 4, name: 'Fabrazyme', dose: '200mg', icon: '💊', color: '#D7E8FF', time: '15:10', frequency: 'Every week' },
  { id: 5, name: 'Ketoprofen', dose: '10mg', icon: '🩹', color: '#E8E8E8', time: '21:00', frequency: 'Every day' },
  { id: 6, name: 'Adenovirus', dose: '0.3ml', icon: '💉', color: '#D7FFE8', time: '21:30', frequency: 'Every day' },
  { id: 7, name: 'Macrobid', dose: '100mg', icon: '💊', color: '#E8FFD7', time: '21:30', frequency: 'Every day' },
];

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('devix_medicines');
    if (stored) {
      try {
        setMedicines(JSON.parse(stored));
      } catch {
        setMedicines(DEFAULT_MEDICINES);
        localStorage.setItem('devix_medicines', JSON.stringify(DEFAULT_MEDICINES));
      }
    } else {
      setMedicines(DEFAULT_MEDICINES);
      localStorage.setItem('devix_medicines', JSON.stringify(DEFAULT_MEDICINES));
    }
  }, []);

  const saveMedicines = (meds) => {
    setMedicines(meds);
    localStorage.setItem('devix_medicines', JSON.stringify(meds));
  };

  const addMedicine = (medicine) => {
    const newMedicine = { ...medicine, id: Date.now() };
    const updated = [...medicines, newMedicine];
    saveMedicines(updated);
    return newMedicine;
  };

  const updateMedicine = (id, data) => {
    const updated = medicines.map(m => m.id === id ? { ...m, ...data } : m);
    saveMedicines(updated);
  };

  const deleteMedicine = (id) => {
    const updated = medicines.filter(m => m.id !== id);
    saveMedicines(updated);
  };

  const getTrackerForDate = (date) => {
    const key = `devix_tracker_${date.toDateString()}`;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : {};
  };

  const toggleMedicineTaken = (medicineId, date) => {
    const key = `devix_tracker_${date.toDateString()}`;
    const current = getTrackerForDate(date);
    const updated = { ...current, [medicineId]: !current[medicineId] };
    localStorage.setItem(key, JSON.stringify(updated));
    return updated;
  };

  const getAdherenceRate = () => {
    let totalDays = 0;
    let takenCount = 0;
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const tracker = getTrackerForDate(d);
      medicines.forEach(m => {
        totalDays++;
        if (tracker[m.id]) takenCount++;
      });
    }
    return totalDays > 0 ? Math.round((takenCount / totalDays) * 100) : 0;
  };

  return (
    <MedicineContext.Provider value={{
      medicines,
      addMedicine,
      updateMedicine,
      deleteMedicine,
      getTrackerForDate,
      toggleMedicineTaken,
      getAdherenceRate,
    }}>
      {children}
    </MedicineContext.Provider>
  );
};

export const useMedicine = () => {
  const context = useContext(MedicineContext);
  if (!context) throw new Error('useMedicine must be used within MedicineProvider');
  return context;
};
