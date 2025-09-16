import { StateCreator } from 'zustand/vanilla';

import { ChatStore } from '@/store/chat/store';

import { ChatDallEAction, dalleSlice } from './dalle';
import { LocalFileAction, localFileSlice } from './localFile';
import { SearchAction, searchSlice } from './search';
import { WellnessAction, wellnessSlice } from './wellness';

export interface ChatBuiltinToolAction extends ChatDallEAction, SearchAction, LocalFileAction, WellnessAction {}

export const chatToolSlice: StateCreator<
  ChatStore,
  [['zustand/devtools', never]],
  [],
  ChatBuiltinToolAction
> = (...params) => ({
  ...dalleSlice(...params),
  ...searchSlice(...params),
  ...localFileSlice(...params),
  ...wellnessSlice(...params),
});
