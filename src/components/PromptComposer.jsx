import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Attachment01Icon } from '@hugeicons/core-free-icons';
import { AI_MODELS } from '../config/aiModels';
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
    showToast,
    selectedAiModel,
    updateSelectedAiModel,
  } = useAppState();
  const controllerRef = useRef(null);

  const handleSend = async (text, options, trigger) => {
    if (trigger === 'enter') onEnterSubmit?.();
    else onSubmit?.();
    controllerRef.current = new AbortController();
    return sendMessage(text, {
      focusChatOnMobile,
      mode,
      attachments: options?.attachments || [],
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
        models={AI_MODELS}
        busy={isAiTyping}
        onSend={handleSend}
        onStop={() => controllerRef.current?.abort()}
        onAttach={() => {}}
        onError={(message) => showToast(message)}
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
