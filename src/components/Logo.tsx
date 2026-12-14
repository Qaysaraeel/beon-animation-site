/** "qay." wordmark inside a design-tool selection frame (corner handles), echoing the reference. */
export function Logo() {
  const handle = 'absolute size-[5px] border border-accent bg-white'
  return (
    <span aria-hidden className="relative mx-1.5 inline-flex items-center bg-[#dbe5f7] px-1.5 py-0.5 ring-1 ring-accent">
      <span className="text-[17px] leading-none font-medium tracking-[-0.04em] text-foreground">qay.</span>
      <span className={`${handle} -top-[3px] -left-[3px]`} />
      <span className={`${handle} -top-[3px] -right-[3px]`} />
      <span className={`${handle} -bottom-[3px] -left-[3px]`} />
      <span className={`${handle} -right-[3px] -bottom-[3px]`} />
    </span>
  )
}
