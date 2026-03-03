import React from 'react';

export interface Subject {
  id: string;
  name: string;
}

export interface StudySession {
  id: string;
  subjectId: string;
  date: string;
  duration: number;
  content: string;
  note: string;
  createdAt: string;
}

export interface MonthlyGoal {
  id: string;
  subjectId: string;
  month: string;
  targetMinutes: number;
}

export const generateId = () => Math.random().toString(36).slice(2, 10);

export const formatDuration = (totalMinutes: number): string => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours > 0 && minutes > 0) return `${hours}g ${minutes}p`;
  if (hours > 0) return `${hours}g`;
  return `${minutes}p`;
};

export function useLocalStorage<T>(storageKey: string, initialValue: T) {
  const [storedValue, setStoredValue] = React.useState<T>(() => {
    try {
      const item = localStorage.getItem(storageKey);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T | ((prev: T) => T)) => {
    setStoredValue(prevValue => {
      const nextValue = typeof value === 'function' ? (value as (prev: T) => T)(prevValue) : value;
      localStorage.setItem(storageKey, JSON.stringify(nextValue));
      return nextValue;
    });
  };

  return [storedValue, setValue] as const;
}