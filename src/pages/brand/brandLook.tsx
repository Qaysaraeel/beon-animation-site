import type { BrandItem } from '../../data/types'

/** Logo on white, with a thin palette strip along the bottom. */
export function BrandArt({ b, big }: { b: BrandItem; big?: boolean }) {
  return (
    <span className="relative flex h-full w-full flex-col bg-white">
      <span className="grid flex-1 place-items-center">
        <img src={b.logo} alt="" draggable={false} className={`object-contain ${big ? 'max-h-[34%] w-[68%]' : 'max-h-[48%] w-[72%]'}`} />
      </span>
      <span className="flex h-1.5 w-full" aria-hidden>
        {b.palette.map((p) => (
          <span key={p.hex} className="flex-1" style={{ background: p.hex }} />
        ))}
      </span>
    </span>
  )
}
