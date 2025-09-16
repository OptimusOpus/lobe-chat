'use client';

import { ActionIcon } from '@lobehub/ui';
import { Book, Heart, PlusCircle } from 'lucide-react';
import { memo } from 'react';

import { useChatStore } from '@/store/chat';
import { BuiltinRenderProps } from '@/types/tool';

import { WellnessToolState } from '../../../store/chat/slices/builtinTool/actions/wellness';

const WellnessRender = memo<BuiltinRenderProps<string, any, WellnessToolState>>(({ content, messageId }) => {
  const [writeMoodEntry] = useChatStore((s) => [
    s.writeMoodEntry,
  ]);

  try {
    const data = JSON.parse(content);

    // Handle different types of responses
    if (data.hasTodayEntry !== undefined) {
      // Check today mood entry response
      return (
        <div className="space-y-2 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-pink-500" />
            <span className="font-medium">Daily Mood Check</span>
          </div>
          <p className="text-sm text-gray-600">
            {data.hasTodayEntry
              ? 'You\'ve already logged your mood today! 🌟'
              : 'Ready to log your mood for today?'}
          </p>
          {!data.hasTodayEntry && (
            <div className="flex gap-2 mt-3">
              <ActionIcon
                icon={PlusCircle}
                onClick={() => {
                  // For demo purposes, let's log a mood entry with score 7
                  // In real implementation, this would open a form
                  writeMoodEntry(messageId, 7, 'Feeling good today!');
                }}
                size="small"
                title="Log mood entry"
              />
            </div>
          )}
        </div>
      );
    }

    if (data.entries) {
      // Read mood log response
      return (
        <div className="space-y-2 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border">
          <div className="flex items-center gap-2">
            <Book className="h-5 w-5 text-purple-500" />
            <span className="font-medium">Mood Log ({data.count} entries)</span>
          </div>
          {data.entries.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {data.entries.slice(-5).map((entry: any, index: number) => (
                <div className="flex justify-between items-center p-2 bg-white rounded border" key={index}>
                  <span className="text-sm font-mono">{entry.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                      {entry.score}/10
                    </span>
                    {entry.note && (
                      <span className="text-xs text-gray-600 max-w-32 truncate">
                        {entry.note}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-600">No mood entries yet. Start logging your daily mood!</p>
          )}
        </div>
      );
    }

    if (data.success !== undefined) {
      // Write mood entry response
      return (
        <div className="space-y-2 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-green-500" />
            <span className="font-medium">
              {data.success ? 'Mood Logged Successfully!' : 'Failed to Log Mood'}
            </span>
          </div>
          <p className="text-sm text-gray-600">{data.message}</p>
          {data.success && (
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                {data.score}/10
              </span>
              {data.note && (
                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                  {data.note}
                </span>
              )}
            </div>
          )}
        </div>
      );
    }

    // Default fallback
    return (
      <div className="space-y-2 p-4 bg-gray-50 rounded-lg border">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-gray-500" />
          <span className="font-medium">Wellness Tool Response</span>
        </div>
        <pre className="text-sm text-gray-600 whitespace-pre-wrap">{content}</pre>
      </div>
    );
  } catch {
    return (
      <div className="space-y-2 p-4 bg-red-50 rounded-lg border border-red-200">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-red-500" />
          <span className="font-medium text-red-700">Error</span>
        </div>
        <p className="text-sm text-red-600">Unable to parse wellness tool response</p>
        <pre className="text-xs text-gray-500 whitespace-pre-wrap">{content}</pre>
      </div>
    );
  }
});

WellnessRender.displayName = 'WellnessRender';

export default WellnessRender;