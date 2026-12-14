import { useEffect, useRef, useState } from "react";
import { motion, useIsPresent } from "motion/react";
import { styles } from "../../data/styles";
import type { StyleId } from "../../data/types";
import { Dialog } from "../../components/Dialog";
import { useLang } from "../../i18n/lang";
import { homeUi } from "../../i18n/ui";

interface Props {
  id: StyleId | null;
  onClose(): void;
  onNavigate(id: StyleId): void;
}

const N = styles.length;
const TITLE_H = 34;
const GAP = 22;
const SCALES = [1, 0.8, 0.66, 0.55];

/** Shortest signed distance on the ring, so the carousel wraps around. */
const ringOffset = (i: number, cur: number) => {
  let o = i - cur;
  if (o > N / 2) o -= N;
  if (o < -N / 2) o += N;
  return o;
};

/** x of a card centre at offset o, packing scaled neighbours edge to edge. */
const xAt = (o: number, w: number) => {
  let x = 0;
  for (let k = 1; k <= Math.abs(o); k++)
    x += (SCALES[k - 1] * w) / 2 + GAP + (SCALES[k] * w) / 2;
  return Math.sign(o) * x;
};

function useWindowSize() {
  const calc = () => {
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    let h = Math.min(vh * 0.5, 600) - TITLE_H;
    let w = (h * 9) / 16;
    if (w > vw * 0.66) {
      w = vw * 0.66;
      h = (w * 16) / 9;
    }
    return { w, h };
  };
  const [s, setS] = useState(calc);
  useEffect(() => {
    const on = () => setS(calc());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return s;
}

function FullVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const present = useIsPresent();
  // Closing starts an exit animation; silence the video right away, not after it.
  useEffect(() => {
    if (!present) ref.current?.pause();
  }, [present]);
  useEffect(() => {
    const v = ref.current;
    v?.play().catch(() => {});
    // Unmount (close or switch style) must silence this video.
    return () => v?.pause();
  }, []);
  return (
    <video
      ref={ref}
      data-full
      src={src}
      poster={poster}
      preload="none"
      controls
      playsInline
      className="h-full w-full bg-black object-cover"
    />
  );
}

function TrafficLights({
  onClose,
  onFull,
}: {
  onClose(): void;
  onFull(): void;
}) {
  const { t } = useLang();
  const dot =
    "group/d grid size-3 cursor-pointer place-items-center rounded-full ring-1 ring-black/10";
  const glyph = "size-2 opacity-0 transition-opacity group-hover/l:opacity-100";
  return (
    <div className="group/l flex items-center gap-2">
      <button
        type="button"
        aria-label={t(homeUi.close)}
        onClick={onClose}
        className={`${dot} bg-[#ff5f57]`}
      >
        <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
          <path d="M2 2l4 4M6 2L2 6" stroke="#4d0000" strokeWidth="1.2" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={t(homeUi.minimize)}
        onClick={onClose}
        className={`${dot} bg-[#febc2e]`}
      >
        <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
          <path d="M1.5 4h5" stroke="#5a3a00" strokeWidth="1.2" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={t(homeUi.fullscreen)}
        onClick={onFull}
        className={`${dot} bg-[#28c840]`}
      >
        <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
          <path d="M2 5.5V2h3.5zM6 2.5V6H2.5z" fill="#0a4a12" />
        </svg>
      </button>
    </div>
  );
}

export function StyleDetail({ id, onClose, onNavigate }: Props) {
  const { t } = useLang();
  const { w, h } = useWindowSize();
  const cur = styles.findIndex((s) => s.id === id);
  const s = cur >= 0 ? styles[cur] : null;
  const go = (d: number) => onNavigate(styles[(cur + d + N) % N].id);
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!s) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "VIDEO") return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const fullscreen = () => {
    const v = windowRef.current?.querySelector("video") as
      (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen)
      v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.());
    else v.webkitEnterFullscreen?.();
  };

  const spring = { type: "spring", stiffness: 260, damping: 32 } as const;

  return (
    <Dialog
      open={!!s}
      onClose={onClose}
      labelledBy="style-title"
      closeLabel={t(homeUi.close)}
      backdrop="light"
      hideClose
      className="max-w-none"
    >
      {s && (
        <div className="flex flex-col items-center">
          {/* carousel */}
          <div className="relative">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t(homeUi.prev)}
              className="absolute top-1/2 z-20 -translate-y-1/2 grid size-10 cursor-pointer place-items-center rounded-full bg-white/80 text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur transition hover:bg-white left-3 sm:left-8"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                <path
                  d="M10 3 5 8l5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t(homeUi.next)}
              className="absolute top-1/2 z-20 -translate-y-1/2 grid size-10 cursor-pointer place-items-center rounded-full bg-white/80 text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur transition hover:bg-white right-3 sm:right-8"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                <path
                  d="m6 3 5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <motion.div
              className="relative w-screen touch-pan-y"
              style={{ height: h + TITLE_H }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) go(1);
                else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
              }}
            >
              {styles.map((st, i) => {
                const o = ringOffset(i, cur);
                const a = Math.abs(o);
                if (a > 3) return null;
                const active = o === 0;
                return (
                  <motion.div
                    key={st.id}
                    className="absolute top-0 left-1/2"
                    style={{ width: w, marginLeft: -w / 2, zIndex: 10 - a }}
                    initial={false}
                    animate={{
                      x: xAt(o, w),
                      scale: SCALES[a],
                      opacity: a === 0 ? 1 : a === 1 ? 0.75 : a === 2 ? 0.4 : 0,
                    }}
                    transition={spring}
                  >
                    {active ? (
                      <motion.div
                        ref={windowRef}
                        layoutId={`card-${st.id}`}
                        className="overflow-hidden rounded-[14px] bg-white/80 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45),0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-xl"
                      >
                        <div
                          className="relative flex items-center px-3.5"
                          style={{ height: TITLE_H }}
                        >
                          <TrafficLights
                            onClose={onClose}
                            onFull={fullscreen}
                          />
                          <span className="pointer-events-none absolute inset-x-0 text-center text-[12px] font-medium text-black/50">
                            {String(st.no).padStart(2, "0")} · {st.group}
                          </span>
                        </div>
                        <div style={{ height: h }}>
                          <FullVideo
                            key={st.id}
                            src={st.fullSrc}
                            poster={st.poster}
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <button
                        type="button"
                        tabIndex={a === 1 ? 0 : -1}
                        aria-label={st.name}
                        onClick={() => onNavigate(st.id)}
                        className="block w-full cursor-pointer overflow-hidden rounded-[12px] shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)] ring-1 ring-black/5"
                        style={{ marginTop: TITLE_H / 2 }}
                      >
                        <img
                          src={st.poster}
                          alt=""
                          draggable={false}
                          className="block w-full object-cover"
                          style={{ height: h }}
                        />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* position dots */}
          <div className="mt-4">
            <div className="flex items-center gap-1.5" aria-hidden>
              {styles.map((st, i) => (
                <motion.span
                  key={st.id}
                  className="h-1.5 rounded-full bg-black/20"
                  animate={{
                    width: i === cur ? 20 : 6,
                    backgroundColor: i === cur ? "#1d1d1f" : "rgba(0,0,0,0.2)",
                  }}
                  transition={spring}
                />
              ))}
            </div>
          </div>

          {/* info under the window */}
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex w-full max-w-[560px] flex-col items-center px-4 text-center"
          >
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#86868b] uppercase">
              Style {String(s.no).padStart(2, "0")} · {s.group}
            </p>
            <h2
              id="style-title"
              className="mt-1 text-[28px] leading-tight font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-[32px]"
            >
              {s.name}
            </h2>
            <p className="mt-1 text-[15px] text-[#6e6e73]">{t(s.tagline)}</p>

            <dl className="mt-5 grid w-full grid-cols-3 divide-x divide-black/[0.07] rounded-2xl bg-white/70 py-3.5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.06] backdrop-blur">
              <Stat
                icon={<IconSpark />}
                label={t(homeUi.statToken)}
                value={`${s.tokenPct[0]}–${s.tokenPct[1]}%`}
                sub={t(homeUi.tokenShort)}
              />
              <Stat
                icon={<IconClock />}
                label={t(homeUi.statRender)}
                value={t(homeUi.renderBig)}
                sub={t(homeUi.renderShort)}
              />
              <Stat
                icon={<IconFrame />}
                label={t(homeUi.statFormat)}
                value={s.formats.split(" · ")[0]}
                sub={`${s.formats.includes("·") ? s.formats + " · " : ""}${s.durationSec} ${t(homeUi.seconds)}`}
              />
            </dl>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[13px] text-[#86868b]">
                {t(homeUi.bestFor)}
              </span>
              {s.bestFor.map((b) => (
                <span
                  key={b.id}
                  className="rounded-full bg-black/[0.05] px-3 py-1 text-[13px] text-[#1d1d1f]"
                >
                  {t(b)}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </Dialog>
  );
}

function Stat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="min-w-0 px-3 sm:px-4">
      <dt className="flex items-center gap-1.5 text-[12px] text-[#86868b]">
        <span className="text-[#1d1d1f]/70">{icon}</span>
        {label}
      </dt>
      <dd className="mt-1 text-[19px] leading-none font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[21px]">
        {value}
      </dd>
      <dd className="mt-1.5 text-[11px] leading-snug text-[#86868b]">{sub}</dd>
    </div>
  );
}

const ico = {
  viewBox: "0 0 16 16",
  className: "size-3.5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  "aria-hidden": true,
} as const;
const IconSpark = () => (
  <svg {...ico}>
    <path
      d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.4 3.4l2.1 2.1M10.5 10.5l2.1 2.1M3.4 12.6l2.1-2.1M10.5 5.5l2.1-2.1"
      strokeLinecap="round"
    />
  </svg>
);
const IconClock = () => (
  <svg {...ico}>
    <circle cx="8" cy="8" r="6.25" />
    <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" />
  </svg>
);
const IconFrame = () => (
  <svg {...ico}>
    <rect x="4.5" y="1.5" width="7" height="13" rx="1.5" />
  </svg>
);
