import { StateCreator } from 'zustand/vanilla';

import { wellnessService } from '@/services/wellness';
import { ChatStore } from '@/store/chat/store';
import { MoodEntry } from '@/tools/wellness/type';

export interface WellnessToolState {
  hasTodayEntry?: boolean;
  lastCheckDate?: string;
  moodEntries?: MoodEntry[];
}

export interface WellnessAction {
  checkTodayMoodEntry: (id: string) => Promise<boolean>;
  internal_triggerWellnessToolCalling: <T = any>(
    id: string,
    callingService: () => Promise<{ content: any; state?: T }>,
  ) => Promise<boolean>;
  readMoodLog: (id: string) => Promise<boolean>;
  toggleWellnessLoading: (id: string, loading: boolean) => void;

  writeMoodEntry: (id: string, score: number, note?: string) => Promise<boolean>;
}

export const wellnessSlice: StateCreator<
  ChatStore,
  [['zustand/devtools', never]],
  [],
  WellnessAction
> = (set, get) => ({
  checkTodayMoodEntry: async (id) => {
    return get().internal_triggerWellnessToolCalling<WellnessToolState>(id, async () => {
      const hasTodayEntry = await wellnessService.checkTodayMoodEntry();
      const today = new Date().toISOString().split('T')[0];

      const state: WellnessToolState = {
        hasTodayEntry,
        lastCheckDate: today,
      };

      return {
        content: {
          hasTodayEntry,
          message: hasTodayEntry
            ? 'Today already has a mood entry'
            : 'No mood entry found for today',
        },
        state,
      };
    });
  },

  internal_triggerWellnessToolCalling: async (id, callingService) => {
    get().toggleWellnessLoading(id, true);
    try {
      const { state, content } = await callingService();
      if (state) {
        await get().updatePluginState(id, state as any);
      }
      await get().internal_updateMessageContent(id, JSON.stringify(content));
    } catch (error) {
      await get().internal_updateMessagePluginError(id, {
        body: error,
        message: (error as Error).message,
        type: 'PluginServerError',
      });
    }
    get().toggleWellnessLoading(id, false);

    return true;
  },

  readMoodLog: async (id) => {
    return get().internal_triggerWellnessToolCalling<WellnessToolState>(id, async () => {
      const moodEntries = await wellnessService.readMoodLog();

      const state: WellnessToolState = {
        moodEntries,
      };

      return {
        content: {
          count: moodEntries.length,
          entries: moodEntries,
          message: `Retrieved ${moodEntries.length} mood entries`,
        },
        state,
      };
    });
  },

  toggleWellnessLoading: (id, loading) => {
    set(
      { wellnessLoading: { ...get().wellnessLoading, [id]: loading } },
      false,
      `toggleWellnessLoading/${loading ? 'start' : 'end'}`,
    );
  },

  writeMoodEntry: async (id, score, note) => {
    return get().internal_triggerWellnessToolCalling<WellnessToolState>(id, async () => {
      const result = await wellnessService.writeMoodEntry(score, note);

      // Refresh the mood log after writing
      const moodEntries = await wellnessService.readMoodLog();
      const today = new Date().toISOString().split('T')[0];

      const state: WellnessToolState = {
        hasTodayEntry: true,
        lastCheckDate: today,
        moodEntries,
      };

      return {
        content: {
          date: today,
          message: result.message,
          note,
          score,
          success: result.success,
        },
        state,
      };
    });
  },
});