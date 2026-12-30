import '../style/AiOrb.css';

export default function AiOrb({
  size = 152,
  listening = false,
  interactive = false,
  onClick,
  ariaLabel = 'Orb AI MediTalk',
}) {
  const Tag = interactive ? 'button' : 'div';

  return (
    <Tag
      type={interactive ? 'button' : undefined}
      onClick={onClick}
      aria-label={interactive ? ariaLabel : undefined}
      aria-pressed={interactive ? listening : undefined}
      className={`ai-orb-wrap ${interactive ? 'is-interactive' : ''} ${listening ? 'is-listening' : ''}`}
      style={{ width: size, height: size }}
    >
      <span className="ai-orb-aura" aria-hidden="true" />
      <span className="ai-orb-core" aria-hidden="true">
        <span className="ai-orb-swirl" />
        <span className="ai-orb-highlight" />
      </span>
    </Tag>
  );
}
