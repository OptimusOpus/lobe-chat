import { MoodEntry } from '@/tools/wellness/type';

export interface WellnessService {
  checkTodayMoodEntry(): Promise<boolean>;
  readMoodLog(): Promise<MoodEntry[]>;
  writeMoodEntry(score: number, note?: string): Promise<{ message: string, success: boolean; }>;
}

class WellnessServiceImpl implements WellnessService {
  private readonly moodLogPath = 'wellness/mood/log.jsonl';

  async checkTodayMoodEntry(): Promise<boolean> {
    try {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
      const entries = await this.readMoodLog();
      return entries.some(entry => entry.date === today);
    } catch {
      // If file doesn't exist or can't be read, assume no entry exists
      return false;
    }
  }

  async readMoodLog(): Promise<MoodEntry[]> {
    try {
      // For browser environment, we'll use localStorage as a fallback
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('lobe-wellness-mood-log');
        if (stored) {
          return stored.split('\n')
            .filter(line => line.trim())
            .map(line => JSON.parse(line))
            .sort((a, b) => a.date.localeCompare(b.date));
        }
        return [];
      }

      // For desktop/server environment, we would read from file system
      // This would be handled by the localFileService
      const localFileService = await import('@/services/electron/localFileService');
      try {
        const result = await localFileService.localFileService.readLocalFile({
          path: this.moodLogPath,
        });

        if (result.content) {
          return result.content.split('\n')
            .filter(line => line.trim())
            .map(line => JSON.parse(line))
            .sort((a, b) => a.date.localeCompare(b.date));
        }
        return [];
      } catch {
        // File doesn't exist or can't be read
        return [];
      }
    } catch (error) {
      console.warn('Error reading mood log:', error);
      return [];
    }
  }

  async writeMoodEntry(score: number, note?: string): Promise<{ message: string, success: boolean; }> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const entry: MoodEntry = {
        date: today,
        score,
        ...(note && { note }),
      };

      // For browser environment, use localStorage
      if (typeof window !== 'undefined') {
        const existing = await this.readMoodLog();
        // Remove any existing entry for today
        const filtered = existing.filter(e => e.date !== today);
        // Add new entry
        filtered.push(entry);
        // Sort by date
        filtered.sort((a, b) => a.date.localeCompare(b.date));

        const jsonlContent = filtered.map(e => JSON.stringify(e)).join('\n');
        localStorage.setItem('lobe-wellness-mood-log', jsonlContent);

        return {
          message: `Mood entry saved for ${today}: ${score}/10${note ? ` (${note})` : ''}`,
          success: true,
        };
      }

      // For desktop/server environment, append to file
      try {
        const localFileService = await import('@/services/electron/localFileService');

        // First, try to read existing content
        const existing = await this.readMoodLog();
        // Remove any existing entry for today
        const filtered = existing.filter(e => e.date !== today);
        // Add new entry
        filtered.push(entry);
        // Sort by date
        filtered.sort((a, b) => a.date.localeCompare(b.date));

        const jsonlContent = filtered.map(e => JSON.stringify(e)).join('\n');

        const result = await localFileService.localFileService.writeFile({
          content: jsonlContent,
          path: this.moodLogPath,
        });

        if (result.success) {
          return {
            message: `Mood entry saved for ${today}: ${score}/10${note ? ` (${note})` : ''}`,
            success: true,
          };
        } else {
          return {
            message: result.error || 'Failed to write mood entry',
            success: false,
          };
        }
      } catch (error) {
        return {
          message: `Error writing mood entry: ${(error as Error).message}`,
          success: false,
        };
      }
    } catch (error) {
      return {
        message: `Error saving mood entry: ${(error as Error).message}`,
        success: false,
      };
    }
  }
}

export const wellnessService = new WellnessServiceImpl();