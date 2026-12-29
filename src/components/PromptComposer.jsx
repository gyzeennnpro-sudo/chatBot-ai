import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Attachment01Icon } from '@hugeicons/core-free-icons';
import { useAppState } from '../context/AppStateContext';
import PromptBar from './PromptBar';
import '../style/PromptComposer.css';

export default function PromptComposer({
  placeholder = 'Ask anything about your learning...',
  focusChatOnMobile = false,
  mode = 'chat',
  onSubmit,
  onEnterSubmit,
  fixed = false,
}) {
  const {
    isAiTyping,
    sendMessage,
    selectedAiModel,
    updateSelectedAiModel,
  } = useAppState();
  const controllerRef = useRef(null);

  const handleSend = async (text, options, trigger) => {
    if (trigger === 'enter') onEnterSubmit?.();
    else onSubmit?.();
    controllerRef.current = new AbortController();
    await sendMessage(text, {
      focusChatOnMobile,
      mode,
      modelOverride: options.model.key,
      signal: controllerRef.current.signal,
    });
  };

  const composer = (
    <div className={`composer-container ${fixed ? 'composer-container--fixed' : ''}`}>
      <PromptBar
        placeholder={placeholder}
        sources={[
          {
            key: 'files',
            name: 'Photos & files',
            description: 'Upload from this device',
            icon: Attachment01Icon,
            attach: true,
          },
        ]}
        models={[
          { key: 'gemini-3-flash-preview', name: 'Gemini 3', fullName: 'Gemini 3 Flash Preview', tag: 'Preview' },
          { key: 'gemini-2.5-flash', name: 'Gemini 2.5', fullName: 'Gemini 2.5 Flash', tag: 'Flagship' },
          { key: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Lite', fullName: 'Gemini 2.5 Flash Lite', tag: 'Fast' },
          { key: 'gemini-flash-latest', name: 'Gemini Latest', fullName: 'Gemini Flash Latest', tag: 'Latest' },
        ]}
        busy={isAiTyping}
        onSend={handleSend}
        onStop={() => controllerRef.current?.abort()}
        onAttach={() => {}}
        onDictate={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 1100));
          return 'Yesterday I visited a museum with my classmates.';
        }}
        onModelChange={updateSelectedAiModel}
        selectedModel={selectedAiModel}
        background="var(--surface-card-solid)"
        color="var(--text-primary)"
        menuBackground="var(--surface-card-solid)"
        sparkColor="var(--accent-gradient)"
        width={448}
        radius={22}
        maxRows={5}
      />
    </div>
  );

  return fixed ? createPortal(composer, document.body) : composer;
}
