const INLINE_PATTERN = /(\*\*[^*\n]+\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*)/g;

function renderInline(text) {
  const nodes = [];
  let lastIndex = 0;
  let match;
  INLINE_PATTERN.lastIndex = 0;

  while ((match = INLINE_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `md-${match.index}`;
    if (token.startsWith('**') || token.startsWith('__')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else {
      nodes.push(<strong key={key}>{token.slice(1, -1)}</strong>);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export default function ChatMessageText({ text }) {
  const blocks = [];
  let paragraphLines = [];
  let listItems = [];

  const flushParagraph = () => {
    if (!paragraphLines.length) return;
    blocks.push({ type: 'paragraph', text: paragraphLines.join('\n') });
    paragraphLines = [];
  };

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push({ type: 'list', items: listItems });
    listItems = [];
  };

  for (const line of String(text || '').split(/\r?\n/)) {
    const bullet = /^\s*[-*•]\s+(.+)$/.exec(line);
    if (bullet) {
      flushParagraph();
      listItems.push(bullet[1]);
    } else if (line.trim() && listItems.length) {
      listItems[listItems.length - 1] += ` ${line.trim()}`;
    } else {
      flushList();
      if (line.trim()) paragraphLines.push(line);
      else flushParagraph();
    }
  }

  flushList();
  flushParagraph();

  return (
    <div className="chat-text-content">
      {blocks.map((block, index) =>
        block.type === 'list' ? (
          <ul className="chat-text-list" key={`list-${index}`}>
            {block.items.map((item, itemIndex) => (
              <li key={`item-${itemIndex}`}>{renderInline(item)}</li>
            ))}
          </ul>
        ) : (
          <p className="chat-text" key={`paragraph-${index}`}>
            {renderInline(block.text)}
          </p>
        ),
      )}
    </div>
  );
}
