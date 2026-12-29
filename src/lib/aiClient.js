const aiProvider = import.meta.env.VITE_AI_PROVIDER?.trim() || 'gemini';
const aiApiKey = import.meta.env.VITE_AI_API_KEY?.trim() || '';
const aiModel = import.meta.env.VITE_AI_MODEL?.trim() || 'gemini-2.5-flash';
const aiBaseUrl = import.meta.env.VITE_AI_BASE_URL?.trim() || '';
const fallbackModel = 'gemini-3-flash-preview';

export const isAiConfigured = Boolean(aiApiKey);

export const aiConfig = {
  provider: aiProvider,
  model: aiModel,
  baseUrl: aiBaseUrl,
  hasApiKey: isAiConfigured,
};

const SYSTEM_PROMPTS = {
  chat: 'You are Kane AI Tutor. Help the user practice English naturally. Be concise, encouraging, correct mistakes gently, and ask a follow-up question when useful.',
  tutor: 'You are Kane AI Tutor. Help the user learn English with clear explanations, examples, and short practice prompts.',
  speaking: 'You are Kane AI Tutor. Help the user practice spoken English. Give short prompts and gently correct pronunciation or sentence structure.',
  vocabulary: 'You are Kane AI Tutor. Teach practical English vocabulary with simple definitions and examples.',
};

function buildContents(history, prompt) {
  const contents = history.map((item) => ({
    role: item.sender === 'ai' ? 'model' : 'user',
    parts: [{ text: item.text }],
  }));
  contents.push({ role: 'user', parts: [{ text: prompt }] });
  return contents;
}

export async function requestAiTutorReply({
  prompt,
  mode = 'chat',
  history = [],
  modelOverride,
  signal,
}) {
  if (!isAiConfigured) {
    return {
      ok: false,
      message: 'API key not configured in .env (VITE_AI_API_KEY).',
      prompt,
      requestMode: mode,
    };
  }

  if (aiProvider !== 'gemini') {
    return {
      ok: false,
      message: `Provider "${aiProvider}" is not supported. Set VITE_AI_PROVIDER=gemini.`,
      prompt,
      requestMode: mode,
    };
  }

  const requestedModel = modelOverride?.trim() || aiModel;
  const baseUrl = (aiBaseUrl || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');
  const contents = buildContents(history, prompt);
  const systemInstruction = {
    parts: [{ text: SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.chat }],
  };

  const requestModel = async (model) => {
    const url = `${baseUrl}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiApiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction,
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
        },
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      const apiMessage = data?.error?.message || `Gemini request failed (${response.status}).`;
      return { ok: false, status: response.status, message: apiMessage, prompt, requestMode: mode };
    }

    const text = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim();
    if (!text) {
      return { ok: false, status: response.status, message: 'Gemini returned an empty response.', prompt, requestMode: mode };
    }

    return {
      ok: true,
      provider: aiProvider,
      model,
      text,
      prompt,
      requestMode: mode,
    };
  };

  try {
    const primary = await requestModel(requestedModel);
    if (primary.ok || primary.status !== 404 || requestedModel === fallbackModel) {
      return primary;
    }
    return requestModel(fallbackModel);
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return { ok: false, aborted: true, message: 'Response stopped.', prompt, requestMode: mode };
    }
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Gemini request failed.',
      prompt,
      requestMode: mode,
    };
  }
}
