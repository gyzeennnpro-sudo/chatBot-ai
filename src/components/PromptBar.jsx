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
import '../style/PromptBar.css';

export default function PromptBar({
  placeholder = 'Ask anything',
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
  const [value, setValue] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [menu, setMenu] = useState(null);
  const [modelKey, setModelKey] = useState(selectedModel || models[0]?.key || '');
  const fileRef = useRef(null);
  const modelMenuRef = useRef(null);
  const modelButtonRef = useRef(null);

  const selectedModelData = models.find((item) => item.key === modelKey) || models[0];

  useEffect(() => {
    if (selectedModel) setModelKey(selectedModel);
  }, [selectedModel]);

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
    const text = value.trim();
    if ((!text && attachments.length === 0) || busy) return;
    const model = selectedModelData || { key: modelKey, name: modelKey };
    const outgoing = attachments;
    setValue('');
    setAttachments([]);
    setMenu(null);
    const accepted = await onSend?.(text, { attachments: outgoing, model, effort: 'High' }, trigger);
    if (accepted === false) {
      setValue((current) => current || text);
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
      onError?.(`You can attach up to ${MAX_ATTACHMENTS} images per message.`);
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

    if (skippedType) onError?.('Only image files can be attached.');
    if (skippedSize) onError?.('Image is too large (max 15 MB each, 30 MB total).');
    if (skippedLimit) onError?.(`You can attach up to ${MAX_ATTACHMENTS} images per message.`);
    if (!accepted.length) return;

    const results = await Promise.allSettled(accepted.map(prepareImageAttachment));
    const loaded = results
      .filter((result) => result.status === 'fulfilled')
      .map((result) => result.value);
    if (!loaded.length) {
      onError?.('Could not read that image. Try picking it again.');
      return;
    }
    setAttachments((prev) => [...prev, ...loaded].slice(0, MAX_ATTACHMENTS));
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDictate = async () => {
    const dictated = await onDictate?.();
    if (typeof dictated === 'string') {
      setValue(dictated);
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
                  <strong>{item.fullName || item.name}</strong>
                  {item.tag && <small>{item.tag}</small>}
                </span>
                {item.key === modelKey && <span className="prompt-bar-check">✓</span>}
              </button>
            ))}
        </div>
      )}

      {attachments.length > 0 && (
        <div className="prompt-bar-attachments" aria-label="Lampiran gambar">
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
                aria-label={`Remove ${file.name}`}
              >
                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.4} />
              </button>
            </div>
          ))}
        </div>
      )}

      <textarea
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        style={{ maxHeight: `${maxRows * 24}px` }}
      />

      <div className="prompt-bar-toolbar">
        <div className="prompt-bar-left">
          <button
            type="button"
            className="prompt-bar-add"
            onClick={() => fileRef.current?.click()}
            aria-label="Attach files"
          >
            <HugeiconsIcon icon={Add01Icon} size={18} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="prompt-bar-model-pill"
            ref={modelButtonRef}
            onClick={() => setMenu(menu === 'models' ? null : 'models')}
            aria-label="Select AI model"
            aria-haspopup="listbox"
            aria-expanded={menu === 'models'}
          >
            <span className="prompt-bar-model-name">
              {selectedModelData?.name || modelKey}
            </span>
            <HugeiconsIcon icon={ChevronDownIcon} size={14} strokeWidth={2} />
          </button>

        </div>

        <div className="prompt-bar-right">
          <button
            type="button"
            className="prompt-bar-mic"
            onClick={handleDictate}
            aria-label="Dictate"
          >
            <HugeiconsIcon icon={Mic01Icon} size={18} strokeWidth={2} />
          </button>

          {busy ? (
            <button
              type="button"
              className="prompt-bar-send"
              onClick={onStop}
              aria-label="Stop response"
            >
              <HugeiconsIcon icon={StopIcon} size={16} strokeWidth={2} />
            </button>
          ) : (
            <button
              type="button"
              className="prompt-bar-send"
              disabled={!value.trim() && attachments.length === 0}
              onClick={() => submit('click')}
              aria-label="Send message"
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
