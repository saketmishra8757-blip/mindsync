export type Mood = 'Happy' | 'Neutral' | 'Stressed' | 'Exhausted';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export interface DailyData {
  date: string;
  moods: Mood[];
  studyTimeMinutes: number;
  energyLevel: number;
}
