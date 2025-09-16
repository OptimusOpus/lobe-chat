export interface MoodEntry {
  date: string; 
  // 1-10
  note?: string; 
  // YYYY-MM-DD format
  score: number; // Optional note
}

export interface WellnessApiParams {
  checkTodayMoodEntry: Record<string, never>;
  readMoodLog: Record<string, never>;
  writeMoodEntry: {
    note?: string;
    score: number;
  };
}