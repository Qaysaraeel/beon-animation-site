import type { BrandItem } from '../../data/types'

/** Soft wash of the brand's main colour, for the logo area. */
export const tint = (b: BrandItem) => `linear-gradient(160deg, ${b.palette[0].hex}14, ${b.palette[0].hex}2e)`

/** Logo on the brand wash, with a thin palette strip along the bottom. */
export function BrandArt({ b, big }: { b: BrandItem; big?: boolean }) {
  return (
    <span className="relative flex h-full w-full flex-col bg-white" style={{ background: tint(b) }}>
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
