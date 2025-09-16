import { describe, expect, it, vi } from 'vitest';

import { wellnessService } from '@/services/wellness';

// Mock localStorage for testing
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('WellnessService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('checkTodayMoodEntry', () => {
    it('should return false when no entries exist', async () => {
      localStorageMock.getItem.mockReturnValue(null);
      const result = await wellnessService.checkTodayMoodEntry();
      expect(result).toBe(false);
    });

    it('should return true when today has an entry', async () => {
      const today = new Date().toISOString().split('T')[0];
      const mockData = JSON.stringify({
        date: today,
        score: 7,
        note: 'Feeling good',
      });
      localStorageMock.getItem.mockReturnValue(mockData);

      const result = await wellnessService.checkTodayMoodEntry();
      expect(result).toBe(true);
    });

    it('should return false when today has no entry', async () => {
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      const mockData = JSON.stringify({
        date: yesterday,
        score: 5,
        note: 'Yesterday mood',
      });
      localStorageMock.getItem.mockReturnValue(mockData);

      const result = await wellnessService.checkTodayMoodEntry();
      expect(result).toBe(false);
    });
  });

  describe('writeMoodEntry', () => {
    it('should save mood entry successfully', async () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = await wellnessService.writeMoodEntry(8, 'Great day!');

      expect(result.success).toBe(true);
      expect(result.message).toContain('8/10');
      expect(result.message).toContain('Great day!');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'lobe-wellness-mood-log',
        expect.stringContaining('"score":8')
      );
    });

    it('should replace existing entry for today', async () => {
      const today = new Date().toISOString().split('T')[0];
      const existingEntry = JSON.stringify({
        date: today,
        score: 5,
        note: 'Old entry',
      });
      localStorageMock.getItem.mockReturnValue(existingEntry);

      const result = await wellnessService.writeMoodEntry(9, 'Updated entry');

      expect(result.success).toBe(true);
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'lobe-wellness-mood-log',
        expect.stringContaining('"score":9')
      );
    });
  });

  describe('readMoodLog', () => {
    it('should return empty array when no entries exist', async () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = await wellnessService.readMoodLog();

      expect(result).toEqual([]);
    });

    it('should parse and sort mood entries', async () => {
      const mockData = [
        '{"date":"2025-01-15","score":7,"note":"Good day"}',
        '{"date":"2025-01-14","score":5,"note":"Okay day"}',
        '{"date":"2025-01-16","score":9,"note":"Excellent day"}'
      ].join('\n');
      localStorageMock.getItem.mockReturnValue(mockData);

      const result = await wellnessService.readMoodLog();

      expect(result).toHaveLength(3);
      expect(result[0].date).toBe('2025-01-14');
      expect(result[1].date).toBe('2025-01-15');
      expect(result[2].date).toBe('2025-01-16');
    });
  });
});