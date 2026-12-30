import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Attachment01Icon } from '@hugeicons/core-free-icons';
import { AI_MODELS } from '../config/aiModels';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';
import PromptBar from './PromptBar';
import '../style/PromptComposer.css';

export default function PromptComposer({
  placeholder = 'Tanya apa saja...',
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
  const { language, t } = useLanguage();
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

  const handleDictate = () =>
    new Promise((resolve) => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        showToast(t('Browser ini belum mendukung pengenalan suara.'));
        resolve(undefined);
        return;
      }

      const recognition = new SpeechRecognition();
      let settled = false;
      const finish = (transcript) => {
        if (settled) return;
        settled = true;
        resolve(transcript);
      };

      recognition.lang = language === 'en' ? 'en-US' : 'id-ID';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        finish(event.results[0]?.[0]?.transcript?.trim());
      };
      recognition.onerror = (event) => {
        const messages = {
          'not-allowed': 'Izin mikrofon ditolak. Aktifkan izin mic untuk situs ini.',
          'service-not-allowed': 'Layanan pengenalan suara tidak diizinkan browser.',
          'audio-capture': 'Mikrofon tidak ditemukan atau sedang digunakan aplikasi lain.',
          'no-speech': 'Suara tidak terdeteksi. Coba bicara lagi.',
          network: 'Pengenalan suara membutuhkan koneksi internet.',
        };
        showToast(t(messages[event.error] || 'Pengenalan suara gagal. Coba lagi.'));
        finish(undefined);
      };
      recognition.onnomatch = () => {
        showToast(t('Ucapan tidak dikenali. Coba bicara lebih jelas.'));
        finish(undefined);
      };
      recognition.onend = () => finish(undefined);

      try {
        recognition.start();
      } catch {
        showToast(t('Tidak bisa memulai mikrofon. Periksa izin mic browser.'));
        finish(undefined);
      }
    });

  const composer = (
    <div className={`composer-container ${fixed ? 'composer-container--fixed' : ''}`}>
      <PromptBar
        placeholder={t(placeholder)}
        sources={[
          {
            key: 'files',
            name: t('Foto dan file'),
            description: t('Unggah dari perangkat ini'),
            icon: Attachment01Icon,
            attach: true,
          },
        ]}
        models={AI_MODELS}
        busy={isAiTyping}
        onSend={handleSend}
        onStop={() => controllerRef.current?.abort()}
        onAttach={() => {}}
        onError={(message) => showToast(t(message))}
        onDictate={handleDictate}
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
