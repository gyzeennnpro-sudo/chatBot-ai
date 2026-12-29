import { useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Add01Icon,
  ArrowUp02Icon,
  ChevronDownIcon,
  Mic01Icon,
  StopIcon,
} from '@hugeicons/core-free-icons';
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

  const selectedModelData = models.find((item) => item.key === modelKey) || models[0];

  useEffect(() => {
    if (selectedModel) setModelKey(selectedModel);
  }, [selectedModel]);

  const submit = async (trigger) => {
    const text = value.trim();
    if (!text || busy) return;
    const model = selectedModelData || { key: modelKey, name: modelKey };
    await onSend?.(text, { attachments, model, effort: 'High' }, trigger);
    setValue('');
    setAttachments([]);
    setMenu(null);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submit('enter');
    }
  };

  const handleFile = (event) => {
    const files = Array.from(event.target.files || []);
    setAttachments((prev) => [...prev, ...files]);
    event.target.value = '';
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
        <div className="prompt-bar-menu">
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
        <div className="prompt-bar-attachments">
          {attachments.map((file, index) => (
            <div key={`${file.name}-${index}`} className="prompt-bar-attachment-card">
              <span className="prompt-bar-attachment-icon">📎</span>
              <span className="prompt-bar-attachment-name">{file.name}</span>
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

          <span className="prompt-bar-effort-static">High</span>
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
              disabled={!value.trim()}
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
        multiple
        hidden
        onChange={handleFile}
      />
    </div>
  );
}
