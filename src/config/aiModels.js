export const AI_MODELS = [
  {
    key: 'gemini-flash-lite-latest',
    name: 'Flash Lite',
    fullName: 'Gemini Flash Lite (Terbaru)',
    tag: 'Cepat',
  },
  {
    key: 'gemini-3.6-flash',
    name: 'Gemini 3.6',
    fullName: 'Gemini 3.6 Flash',
    tag: 'Unggulan',
  },
  {
    key: 'gemini-3.5-flash-lite',
    name: 'Gemini 3.5',
    fullName: 'Gemini 3.5 Flash Lite',
    tag: 'Stabil',
  },
  {
    key: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1',
    fullName: 'Gemini 3.1 Flash Lite',
    tag: 'Ringan',
  },
];

export const DEFAULT_AI_MODEL = AI_MODELS[0].key;

// Tried in order when the selected model is unavailable, rate-limited, or overloaded.
export const AI_MODEL_FALLBACKS = [
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.6-flash',
];

export function resolveModelKey(key) {
  return AI_MODELS.some((model) => model.key === key) ? key : DEFAULT_AI_MODEL;
}
