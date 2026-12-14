/** Letter roll from the reference nav: on hover of a `group` parent each letter slides up, staggered, and a copy rolls in from below. */
export function Roll({ text }: { text: string }) {
  const letters = () =>
    [...text].map((ch, i) => (
      <span
        key={i}
        style={{ transitionDelay: `${i * 22}ms` }}
        className="inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none"
      >
        {ch}
      </span>
    ))
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="relative inline-flex overflow-hidden py-[0.05em] leading-[1.25]">
        <span className="inline-flex">{letters()}</span>
        <span className="absolute top-full left-0 inline-flex">{letters()}</span>
      </span>
    </>
  )
}
