export function RevealLetters({ text }) {
  return (
    <span aria-hidden="true">
      {[...text].map((letter, index) => <span data-reveal-letter key={index}>{letter}</span>)}
    </span>
  );
}

export default function SectionTitle({ id, text, emphasis }) {
  return (
    <h2 id={id} lang="en" aria-label={emphasis ? `${text} ${emphasis}` : text} data-reveal-letters="after-entry">
      <RevealLetters text={text} />
      {emphasis && <>{' '}<em><RevealLetters text={emphasis} /></em></>}
    </h2>
  );
}
