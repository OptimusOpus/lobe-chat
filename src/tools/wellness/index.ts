import { BuiltinToolManifest } from '@/types/tool';

import { systemPrompt } from './systemRole';

export const WellnessApiName = {
  checkTodayMoodEntry: 'checkTodayMoodEntry',
  readMoodLog: 'readMoodLog',
  writeMoodEntry: 'writeMoodEntry',
};

export const WellnessManifest: BuiltinToolManifest = {
  api: [
    {
      description:
        'Check if today already has a mood entry to avoid duplicate prompts. Returns true if entry exists, false otherwise.',
      name: WellnessApiName.checkTodayMoodEntry,
      parameters: {
        properties: {},
        type: 'object',
      },
    },
    {
      description:
        'Read the entire mood log in JSONL format. Returns all mood entries sorted by date.',
      name: WellnessApiName.readMoodLog,
      parameters: {
        properties: {},
        type: 'object',
      },
    },
    {
      description:
        'Write a mood entry for today. Input should be a score (1-10) and optional note.',
      name: WellnessApiName.writeMoodEntry,
      parameters: {
        properties: {
          note: {
            description: 'Optional note about the mood/feeling',
            type: 'string',
          },
          score: {
            description: 'Mood score from 1 (very bad) to 10 (excellent)',
            maximum: 10,
            minimum: 1,
            type: 'number',
          },
        },
        required: ['score'],
        type: 'object',
      },
    },
  ],
  identifier: 'lobe-wellness',
  meta: {
    avatar: '🌱',
    title: 'Wellness Tracker',
  },
  systemRole: systemPrompt,
  type: 'builtin',
};