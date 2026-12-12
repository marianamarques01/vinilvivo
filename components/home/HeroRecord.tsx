"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Disco protagonista do hero.
 *
 * - O vinil gira de verdade (requestAnimationFrame) a 33⅓ RPM, com partida
 *   e parada suaves como um prato de toca-discos.
 * - O reflexo de luz NÃO gira com o disco (fica parado, como na vida real) —
 *   é isso que dá a sensação de movimento nos sulcos.
 * - "Antes": poeira e fiapos presos nos sulcos, brilho apagado.
 *   "Depois": a poeira some numa varredura dourada e o sulco volta a brilhar.
 *   Ao carregar, o disco começa sujo e se limpa sozinho.
 * - O disco toca música de verdade: está ligado ao player oficial do Spotify
 *   (iFrame API). Tocar no disco dá play/pause na faixa, e o disco gira só
 *   enquanto a música toca.; o braço desce e levanta junto. Antes do primeiro
 *   play o disco gira sozinho, só como animação.
 * - Com prefers-reduced-motion o disco fica parado e já limpo.
 */

const SIZE = 1000;
const C = SIZE / 2;

// PRNG com semente fixa: a poeira sai igual no servidor e no cliente (sem hydration mismatch).
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Speck = { x: number; y: number; r: number; o: number };
type Fiber = { d: string; o: number };

const { specks, fibers } = (() => {
  const rnd = seeded(42);
  const polar = (rMin: number, rMax: number) => {
    const a = rnd() * Math.PI * 2;
    const r = rMin + Math.sqrt(rnd()) * (rMax - rMin);
    return { x: C + Math.cos(a) * r, y: C + Math.sin(a) * r, a };
  };
  const specks: Speck[] = Array.from({ length: 220 }, () => {
    const p = polar(175, 478);
    return { x: +p.x.toFixed(1), y: +p.y.toFixed(1), r: +(0.8 + rnd() * 2.6).toFixed(2), o: +(0.35 + rnd() * 0.55).toFixed(2) };
  });
  const fibers: Fiber[] = Array.from({ length: 14 }, () => {
    const p = polar(200, 460);
    const len = 18 + rnd() * 34;
    const bend = (rnd() - 0.5) * 22;
    const dx = Math.cos(p.a + Math.PI / 2) * len;
    const dy = Math.sin(p.a + Math.PI / 2) * len;
    const d = `M${p.x.toFixed(1)} ${p.y.toFixed(1)} q${(dx / 2 + bend).toFixed(1)} ${(dy / 2 - bend).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)}`;
    return { d, o: +(0.35 + rnd() * 0.4).toFixed(2) };
  });
  return { specks, fibers };
})();

// Sulcos: muitos anéis finos + 4 "faixas" (intervalos entre músicas) mais escuros.
const grooves = Array.from({ length: 42 }, (_, i) => 184 + i * 7.1);
const trackGaps = [238, 300, 362, 424];

const RPM = 100 / 3;

/**
 * O que o disco toca: a playlist oficial "Rock Classics" do Spotify. Para trocar,
 * cole o URI de outra playlist, álbum ou faixa (Compartilhar → Copiar link).
 */
export const HERO_MUSIC = {
  label: "Rock clássico",
  uri: "spotify:playlist:37i9dQZF1DWXRqgorJj26U",
} as const;

// --- Spotify iFrame API (mínimo tipado do que usamos) ---------------------------------
type SpotifyController = {
  togglePlay: () => void;
  destroy: () => void;
  addListener: (
    event: "playback_update" | "ready",
    cb: (e: { data: { isPaused: boolean; isBuffering: boolean; position: number } }) => void
  ) => void;
};
type SpotifyIFrameAPI = {
  createController: (
    el: HTMLElement,
    opts: { uri: string; width?: string | number; height?: number },
    cb: (c: SpotifyController) => void
  ) => void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    __spotifyApi?: Promise<SpotifyIFrameAPI>;
  }
}

/** Carrega o script do Spotify uma única vez (sobrevive ao remount do Strict Mode). */
function loadSpotifyApi(): Promise<SpotifyIFrameAPI> {
  if (window.__spotifyApi) return window.__spotifyApi;
  window.__spotifyApi = new Promise((resolve) => {
    window.onSpotifyIframeApiReady = (api) => resolve(api);
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    document.body.appendChild(script);
  });
  return window.__spotifyApi;
}

export function HeroRecord() {
  const spinRef = useRef<HTMLDivElement | null>(null);
  const angle = useRef(0);
  const velocity = useRef(0); // graus por ms
  const target = useRef(0);
  // Giro "decorativo" antes de a música começar.
  const [idleSpin, setIdleSpin] = useState(true);
  // Estado real da música (null = ainda não tocou).
  const [musicPaused, setMusicPaused] = useState<boolean | null>(null);
  const controllerRef = useRef<SpotifyController | null>(null);
  const embedHostRef = useRef<HTMLDivElement | null>(null);
  const [clean, setClean] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const [reduced, setReduced] = useState(false);
  // Some depois que o visitante usa o braço pela primeira vez.
  const [hintSeen, setHintSeen] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const wasPausedRef = useRef(true);

  // Detecta reduced motion; nesse caso, disco parado e limpo.
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (m.matches) {
      setReduced(true);
      setIdleSpin(false);
      setClean(true);
      return;
    }
    // O disco começa sujo e com o braço levantado: quem limpa é o visitante,
    // clicando no braço (o balão de dica aponta para ele).
  }, []);

  const playing = musicPaused === null ? idleSpin : !musicPaused;

  useEffect(() => {
    target.current = playing ? (RPM * 360) / 60000 : 0;
  }, [playing]);

  // Monta o player do Spotify. O iframe é criado dentro de um nó filho próprio,
  // porque o createController SUBSTITUI o elemento recebido.
  useEffect(() => {
    const host = embedHostRef.current;
    if (!host) return;
    let cancelled = false;
    const slot = document.createElement("div");
    host.appendChild(slot);
    loadSpotifyApi().then((api) => {
      if (cancelled) return;
      api.createController(slot, { uri: HERO_MUSIC.uri, width: "100%", height: 80 }, (controller) => {
        if (cancelled) {
          controller.destroy();
          return;
        }
        controllerRef.current = controller;
        controller.addListener("playback_update", (e) => {
          // Antes do primeiro play o embed manda isPaused=true com position 0: ignora.
          if (e.data.isPaused && e.data.position === 0 && !e.data.isBuffering) {
            setMusicPaused((prev) => (prev === null ? null : true));
            return;
          }
          // Abre o player só na transição pausado → tocando (o Spotify manda
          // updates o tempo todo; reabrir a cada um impediria minimizar).
          if (!e.data.isPaused && wasPausedRef.current) setPlayerOpen(true);
          wasPausedRef.current = e.data.isPaused;
          setMusicPaused(e.data.isPaused);
        });
      });
    });
    return () => {
      cancelled = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
      host.innerHTML = "";
    };
  }, []);

  const onDiscClick = useCallback(() => {
    if (controllerRef.current) {
      controllerRef.current.togglePlay();
    } else if (!reduced) {
      setIdleSpin((v) => !v);
    }
  }, [reduced]);

  // Braço: limpa o disco (se estiver sujo) e dá play/pause na música.
  const onArmClick = useCallback(() => {
    setHintSeen(true);
    setPlayerOpen(true);
    if (!clean) {
      setClean(true);
      setSweepKey((k) => k + 1);
    }
    if (controllerRef.current) controllerRef.current.togglePlay();
  }, [clean]);

  // O braço desce sobre o disco só enquanto a música toca.
  const armDown = musicPaused === false;

  // Loop de rotação com inércia (partida ~1s, parada ~1.5s).
  // Desempenho: o disco é desenhado UMA vez numa camada própria (will-change) e
  // só a camada gira via CSS transform — a GPU faz o giro, sem redesenhar os
  // centenas de sulcos/poeira a cada quadro. O loop também dorme quando o hero
  // sai da tela e quando o disco está parado.
  useEffect(() => {
    if (reduced) return;
    const el = spinRef.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let visible = true;
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const diff = target.current - velocity.current;
      const rate = diff > 0 ? 0.0028 : 0.0018;
      velocity.current += diff * Math.min(1, rate * dt);
      if (Math.abs(velocity.current) < 0.0005 && target.current === 0) velocity.current = 0;
      if (velocity.current !== 0) {
        angle.current = (angle.current + velocity.current * dt) % 360;
        el.style.transform = `rotate(${angle.current.toFixed(2)}deg)`;
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div className="relative min-w-0">
      <div className="relative mx-auto aspect-square w-full max-w-[640px]">
        {/* Halo dourado atrás do disco */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[8%] rounded-full transition-opacity duration-1000"
          style={{
            background: "radial-gradient(closest-side, rgba(228,196,104,0.22), rgba(228,196,104,0.06) 60%, transparent)",
            opacity: clean ? 1 : 0.45,
          }}
        />

        <button
          type="button"
          onClick={onDiscClick}
          aria-label={musicPaused === false ? "Pausar a música" : `Tocar música no disco (${HERO_MUSIC.label})`}
          aria-pressed={musicPaused === false}
          className="absolute inset-[4%] rounded-full shadow-[0_50px_80px_-20px_rgba(0,0,0,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-agulha"
        >
          {/* Camada que gira: disco + poeira, desenhados uma única vez */}
          <div ref={spinRef} className="absolute inset-0 will-change-transform" aria-hidden="true">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full">
              <defs>
                <radialGradient id="hr-vinyl" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1a1a1d" />
                  <stop offset="70%" stopColor="#0e0e10" />
                  <stop offset="100%" stopColor="#060607" />
                </radialGradient>
                <radialGradient id="hr-label" cx="45%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="#fbf5e8" />
                  <stop offset="100%" stopColor="#e6d8b8" />
                </radialGradient>
              </defs>
              <circle cx={C} cy={C} r={492} fill="url(#hr-vinyl)" />
              <circle cx={C} cy={C} r={489} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
              {grooves.map((r) => (
                <circle key={r} cx={C} cy={C} r={r} fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth={1} />
              ))}
              {trackGaps.map((r) => (
                <circle key={r} cx={C} cy={C} r={r} fill="none" stroke="#040405" strokeWidth={5} />
              ))}
              <circle cx={C} cy={C} r={178} fill="none" stroke="#050506" strokeWidth={10} />
              <circle cx={C} cy={C} r={160} fill="url(#hr-label)" />
              <circle cx={C} cy={C} r={160} fill="none" stroke="#c9a227" strokeWidth={6} />
              <circle cx={C} cy={C} r={146} fill="none" stroke="#c9a227" strokeOpacity={0.45} strokeWidth={1.5} />
              <circle cx={C} cy={C} r={11} fill="#0b0d12" />
            </svg>

            {/* Poeira: SVG próprio; o fade é só de opacidade (barato, na GPU) */}
            <svg
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="absolute inset-0 h-full w-full transition-opacity duration-1000 ease-out"
              style={{ opacity: clean ? 0 : 1 }}
            >
              <circle cx={C} cy={C} r={480} fill="rgba(120,110,90,0.10)" />
              {specks.map((sp, i) => (
                <circle key={i} cx={sp.x} cy={sp.y} r={sp.r} fill="#efe6d2" opacity={sp.o} />
              ))}
              {fibers.map((f, i) => (
                <path key={i} d={f.d} fill="none" stroke="#efe6d2" strokeOpacity={f.o} strokeWidth={1.4} strokeLinecap="round" />
              ))}
            </svg>
          </div>

          {/* Varredura dourada de limpeza (não gira) */}
          {sweepKey > 0 && (
            <svg key={sweepKey} viewBox={`0 0 ${SIZE} ${SIZE}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx={C} cy={C} r={480} fill="none" stroke="#e4c468" strokeWidth={10} className="hero-record-sweep" />
            </svg>
          )}

          {/* Reflexo fixo: é ele que faz os sulcos parecerem girar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[0.8%] rounded-full transition-opacity duration-1000"
            style={{
              background:
                "conic-gradient(from 205deg, transparent 0deg, rgba(255,240,200,0.14) 16deg, transparent 44deg, transparent 170deg, rgba(228,196,104,0.18) 192deg, transparent 228deg, transparent 360deg)",
              WebkitMaskImage: "radial-gradient(circle, transparent 33%, #000 35%)",
              maskImage: "radial-gradient(circle, transparent 33%, #000 35%)",
              opacity: clean ? 1 : 0.3,
            }}
          />
        </button>

        {/*
         * Braço do toca-discos — é o "play" da cena: clicar limpa o disco e toca a
         * música. Só o braço recebe clique (o resto do SVG deixa passar para o disco).
         */}
        <svg
          viewBox="0 0 200 520"
          aria-hidden="true"
          className="pointer-events-none absolute right-[-3%] top-[-4%] z-10 h-[74%] origin-[78%_12%] transition-transform duration-700 ease-out"
          style={{ transform: `rotate(${armDown ? 22 : -8}deg)` }}
        >
          <g onClick={onArmClick} className="group/arm cursor-pointer" style={{ pointerEvents: "auto" }}>
            {/* área de clique generosa, invisível */}
            <path d="M156 62 L156 380 Q156 430 120 462" fill="none" stroke="transparent" strokeWidth="60" strokeLinecap="round" />
            <circle cx="156" cy="62" r="48" fill="transparent" />
            <circle cx="156" cy="62" r="44" fill="#16171b" stroke="#c9a227" strokeOpacity="0.5" strokeWidth="2" />
            <circle cx="156" cy="62" r="16" fill="#c9a227" />
            <path
              d="M156 62 L156 380 Q156 430 120 462"
              fill="none"
              stroke="#d8d2c4"
              strokeWidth="9"
              strokeLinecap="round"
              className="transition-[stroke] group-hover/arm:stroke-[#f5eee2]"
            />
            <rect x="92" y="452" width="46" height="62" rx="6" transform="rotate(38 115 483)" fill="#c9a227" className="transition-[fill] group-hover/arm:fill-[#e4c468]" />
            <rect x="140" y="4" width="32" height="30" rx="5" fill="#2a2b30" />
          </g>
        </svg>

        {/* Versão acessível do braço (teclado / leitor de tela) */}
        <button
          type="button"
          onClick={onArmClick}
          className="sr-only focus:not-sr-only focus:absolute focus:right-0 focus:top-0 focus:z-30 focus:rounded-full focus:bg-gold-agulha focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          {armDown ? "Levantar o braço e pausar a música" : "Baixar o braço: limpar o disco e tocar música"}
        </button>

        {/* Balão de dica apontando para o braço */}
        <div
          aria-hidden={hintSeen}
          className={`pointer-events-none absolute right-[16%] top-[-3%] z-20 transition-all duration-500 sm:right-[18%] ${
            hintSeen ? "translate-y-2 opacity-0" : "opacity-100"
          }`}
        >
          <div className="hero-hint relative max-w-[190px] rounded-2xl rounded-tr-sm bg-cream px-3.5 py-2.5 text-[13px] leading-snug text-ink shadow-[0_14px_30px_-10px_rgba(0,0,0,0.7)] sm:max-w-[220px] sm:text-sm">
            <span className="font-semibold">Clique no braço</span> para limpar o disco e ouvir a música{" "}
            <span aria-hidden="true">♪</span>
            {/* setinha apontando para o braço (à direita) */}
            <span
              aria-hidden="true"
              className="absolute -right-[7px] top-3 h-3.5 w-3.5 rotate-45 rounded-[2px] bg-cream"
            />
          </div>
        </div>
      </div>

      {/*
       * Player do Spotify flutuante (canto inferior esquerdo). O iframe fica sempre
       * montado — minimizar só esconde o painel, a música continua tocando.
       * Abre sozinho quando a música começa, para o visitante ver o que toca.
       */}
      <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-3 sm:bottom-6 sm:left-6">
        <div
          id="player-musica"
          aria-hidden={!playerOpen}
          className={`w-[min(340px,calc(100vw-2rem))] origin-bottom-left transition-all duration-300 ease-out ${
            playerOpen ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-2 scale-95 opacity-0"
          }`}
        >
          <div
            ref={embedHostRef}
            className="min-h-[80px] overflow-hidden rounded-xl ring-1 ring-gold-agulha/25 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
          />
        </div>

        <button
          type="button"
          onClick={() => setPlayerOpen((v) => !v)}
          aria-expanded={playerOpen}
          aria-controls="player-musica"
          aria-label={playerOpen ? "Minimizar o player de música" : "Abrir o player de música"}
          className={`flex h-12 w-12 items-center justify-center rounded-full bg-ink text-gold-agulha shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 transition-all duration-300 hover:scale-105 sm:h-14 sm:w-14 ${
            playerOpen ? "ring-gold-agulha" : "ring-gold-agulha/40"
          }`}
        >
          {musicPaused === false ? (
            <span aria-hidden="true" className="flex h-5 items-end gap-[3px]">
              {[0.55, 1, 0.7, 0.9].map((h, i) => (
                <span
                  key={i}
                  className="hero-eq w-[3px] origin-bottom rounded-full bg-gold-agulha"
                  style={{ height: `${h * 100}%`, animationDelay: `${i * 0.14}s` }}
                />
              ))}
            </span>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 18V6l11-2v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6.5" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.5" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
