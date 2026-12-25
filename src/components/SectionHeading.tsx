export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span className="word-mask">
            <span data-word className="inline-block">
              {word}
            </span>
          </span>{' '}
        </span>
      ))}
    </>
  );
}

interface Props {
  index: string;
  label: string;
  title: string;
  id: string;
  intro?: string;
}

export function SectionHeading({ index, label, title, id, intro }: Props) {
  return (
    <header className="mb-14 md:mb-20">
      <p className="eyebrow" data-reveal>
        <span className="text-cyan">{index}</span>
        <span className="h-px w-10 bg-line-strong" />
        {label}
      </p>
      <h2 id={id} data-words className="display mt-6 max-w-[18ch] text-[clamp(2.3rem,6.4vw,5.6rem)]">
        <Words text={title} />
      </h2>
      {intro && (
        <p data-reveal className="mt-6 max-w-xl text-lg text-muted">
          {intro}
        </p>
      )}
    </header>
  );
}
