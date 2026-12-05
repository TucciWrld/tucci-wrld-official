type Props = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  wordClassName?: string;
  delayStep?: number;
};

export function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  wordClassName = '',
  delayStep = 0.045,
}: Props) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-top mr-[0.28em]">
          <span
            className={`word-rise ${wordClassName}`}
            style={{ animationDelay: `${i * delayStep}s` }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
