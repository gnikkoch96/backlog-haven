export const COLLECTION_PRESETS = {
  CURRENT_PLAYING_ONLY: "current-playing-only",
} as const;

export type CollectionPreset =
  (typeof COLLECTION_PRESETS)[keyof typeof COLLECTION_PRESETS];
