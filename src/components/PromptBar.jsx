import { useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Add01Icon,
  ArrowUp02Icon,
  Cancel01Icon,
  ChevronDownIcon,
  Image01Icon,
  Mic01Icon,
  StopIcon,
} from '@hugeicons/core-free-icons';
import {
  MAX_ATTACHMENTS,
  MAX_ATTACHMENT_BYTES,
  MAX_TOTAL_ATTACHMENT_BYTES,
  isImageFile,
  prepareImageAttachment,
} from '../lib/imageAttachment';
import { useLanguage } from '../context/LanguageContext';
import '../style/PromptBar.css';

export default function PromptBar({
  placeholder = 'Tanya apa saja',
  sources = [],
  commands = [],
  models = [],
  efforts = [],
  busy = false,
  onSend,
  onStop,
  onAttach,
  onError,
  onDictate,
  onModelChange,
  selectedModel,
  background = 'var(--surface-card-solid)',
  color = 'var(--text-primary)',
  menuBackground = 'var(--surface-card-solid)',
  sparkColor = 'var(--accent-gradient)',
  width = 448,
  radius = 22,
  maxRows = 5,
}) {
  const { t } = useLanguage();
  const [hasText, setHasText] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [menu, setMenu] = useState(null);
  const [modelKey, setModelKey] = useState(selectedModel || models[0]?.key || '');
  const textareaRef = useRef(null);
  const fileRef = useRef(null);
  const modelMenuRef = useRef(null);
  const modelButtonRef = useRef(null);
  const hasTextRef = useRef(false);

  const selectedModelData = models.find((item) => item.key === modelKey) || models[0];

  useEffect(() => {
    if (selectedModel) setModelKey(selectedModel);
  }, [selectedModel]);

  const syncHasText = (text) => {
    const nextHasText = Boolean(text.trim());
    if (hasTextRef.current !== nextHasText) {
      hasTextRef.current = nextHasText;
      setHasText(nextHasText);
    }
  };

  useEffect(() => {
    if (menu !== 'models') return undefined;

    const handleOutsidePointerDown = (event) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !modelMenuRef.current?.contains(target) &&
        !modelButtonRef.current?.contains(target)
      ) {
        setMenu(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, [menu]);

  const submit = async (trigger) => {
    const text = textareaRef.current?.value.trim() || '';
    if ((!text && attachments.length === 0) || busy) return;
    const model = selectedModelData || { key: modelKey, name: modelKey };
    const outgoing = attachments;
    if (textareaRef.current) textareaRef.current.value = '';
    syncHasText('');
    setAttachments([]);
    setMenu(null);
    const accepted = await onSend?.(text, { attachments: outgoing, model, effort: 'High' }, trigger);
    if (accepted === false) {
      if (textareaRef.current && !textareaRef.current.value.trim()) {
        textareaRef.current.value = text;
        syncHasText(text);
      }
      setAttachments((current) => (current.length ? current : outgoing));
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submit('enter');
    }
  };

  const handleFile = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;

    const slots = MAX_ATTACHMENTS - attachments.length;
    if (slots <= 0) {
      onError?.(t('Kamu dapat melampirkan maksimal {count} gambar per pesan.', { count: MAX_ATTACHMENTS }));
      return;
    }

    let totalBytes = attachments.reduce((sum, item) => sum + (item.size || 0), 0);
    const accepted = [];
    let skippedType = 0;
    let skippedSize = 0;
    let skippedLimit = 0;

    for (const file of files) {
      if (accepted.length >= slots) {
        skippedLimit += 1;
        continue;
      }
      if (!isImageFile(file)) {
        skippedType += 1;
        continue;
      }
      if (
        file.size > MAX_ATTACHMENT_BYTES ||
        totalBytes + file.size > MAX_TOTAL_ATTACHMENT_BYTES
      ) {
        skippedSize += 1;
        continue;
      }
      totalBytes += file.size;
      accepted.push(file);
    }

    if (skippedType)     onError?.(t('Hanya file gambar yang dapat dilampirkan.'));
    if (skippedSize) onError?.(t('Ukuran gambar terlalu besar (maksimal 15 MB per gambar, total 30 MB).'));
    if (skippedLimit) {
    onError?.(t('Kamu dapat melampirkan maksimal {count} gambar per pesan.', { count: MAX_ATTACHMENTS }));
    }
    if (!accepted.length) return;

    const results = await Promise.allSettled(accepted.map(prepareImageAttachment));
    const loaded = results
      .filter((result) => result.status === 'fulfilled')
      .map((result) => result.value);
    if (!loaded.length) {
      onError?.(t('Gambar tidak dapat dibaca. Coba pilih ulang.'));
      return;
    }
    setAttachments((prev) => [...prev, ...loaded].slice(0, MAX_ATTACHMENTS));
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDictate = async () => {
    const dictated = await onDictate?.();
    if (typeof dictated === 'string' && textareaRef.current) {
      textareaRef.current.value = dictated;
      syncHasText(dictated);
    }
  };

  const style = {
    '--prompt-bar-bg': background,
    '--prompt-bar-color': color,
    '--prompt-bar-menu-bg': menuBackground,
    '--prompt-bar-spark': sparkColor,
    '--prompt-bar-width': `${width}px`,
    '--prompt-bar-radius': `${radius}px`,
  };

  return (
    <div className="prompt-bar" style={style}>
      {menu && (
        <div className="prompt-bar-menu" ref={modelMenuRef}>
          {menu === 'models' &&
            models.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`prompt-bar-model-option ${item.key === modelKey ? 'is-selected' : ''}`}
                onClick={() => {
                  setModelKey(item.key);
                  onModelChange?.(item.key);
                  setMenu(null);
                }}
              >
                <span>
                  <strong>{t(item.fullName || item.name)}</strong>
                  {item.tag && <small>{t(item.tag)}</small>}
                </span>
                {item.key === modelKey && <span className="prompt-bar-check">✓</span>}
              </button>
            ))}
        </div>
      )}

      {attachments.length > 0 && (
        <div className="prompt-bar-attachments" aria-label={t('Lampiran gambar')}>
          {attachments.map((file) => (
            <div
              key={file.id}
              className="prompt-bar-attachment-card"
              title={file.name}
            >
              <span className="prompt-bar-attachment-fallback" aria-hidden="true">
                <HugeiconsIcon icon={Image01Icon} size={20} strokeWidth={1.8} />
              </span>
              <img
                className="prompt-bar-attachment-thumb"
                src={file.dataUrl}
                alt={file.name}
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <button
                type="button"
                className="prompt-bar-attachment-remove"
                onClick={() => removeAttachment(file.id)}
                aria-label={t('Hapus {name}', { name: file.name })}
              >
                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.4} />
              </button>
            </div>
          ))}
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={1}
        autoCapitalize="sentences"
        autoCorrect="off"
        onChange={(event) => syncHasText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={t(placeholder)}
        aria-label={t(placeholder)}
        spellCheck={false}
        style={{ maxHeight: `${maxRows * 24}px` }}
      />

      <div className="prompt-bar-toolbar">
        <div className="prompt-bar-left">
          <button
            type="button"
            className="prompt-bar-add"
            onClick={() => fileRef.current?.click()}
            aria-label={t('Lampirkan file')}
          >
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="prompt-bar-model-pill"
            ref={modelButtonRef}
            onClick={() => setMenu(menu === 'models' ? null : 'models')}
            aria-label={t('Pilih model AI')}
            aria-haspopup="listbox"
            aria-expanded={menu === 'models'}
          >
            <span className="prompt-bar-model-name">
              {t(selectedModelData?.name || modelKey)}
            </span>
            <HugeiconsIcon icon={ChevronDownIcon} size={14} strokeWidth={2} />
          </button>

        </div>

        <div className="prompt-bar-right">
          {busy ? (
            <button
              type="button"
              className="prompt-bar-send"
              onClick={onStop}
              aria-label={t('Hentikan respons')}
            >
              <HugeiconsIcon icon={StopIcon} size={16} strokeWidth={2} />
            </button>
          ) : (
            <button
              type="button"
              className="prompt-bar-send"
              disabled={!hasText && attachments.length === 0}
              onClick={() => submit('click')}
              aria-label={t('Kirim pesan')}
            >
              <HugeiconsIcon icon={ArrowUp02Icon} size={18} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={handleFile}
      />
    </div>
  );
}
