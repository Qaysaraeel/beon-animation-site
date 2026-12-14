/**
 * "qay." wordmark as selected text, like the reference: a soft blue highlight
 * with iOS-style selection handles (left: dot on top, right: dot at the bottom).
 * On hover the handles stretch a little.
 */
export function Logo() {
  const stem = 'absolute w-[2px] rounded-full bg-accent transition-transform duration-300 ease-out'
  const dot = 'absolute left-1/2 size-[6px] -translate-x-1/2 rounded-full bg-accent'
  return (
    <span aria-hidden className="group/logo relative mx-1 inline-flex h-[26px] items-center px-[5px]">
      <span className="absolute inset-x-[3px] top-[5px] bottom-[5px] bg-accent/20" />
      <span className="relative text-[17px] leading-none font-medium tracking-[-0.04em] text-foreground">qay.</span>
      <span className={`${stem} top-[2px] bottom-[5px] left-[2px] origin-bottom group-hover/logo:scale-y-110`}>
        <span className={`${dot} -top-[3px]`} />
      </span>
      <span className={`${stem} top-[5px] right-[2px] bottom-[2px] origin-top group-hover/logo:scale-y-110`}>
        <span className={`${dot} -bottom-[3px]`} />
      </span>
    </span>
  )
}
