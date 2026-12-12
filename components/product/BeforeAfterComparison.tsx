"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface BeforeAfterComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  beforeSubLabel?: string;
  afterLabel?: string;
  afterSubLabel?: string;
  /** Proporção do container (padrão 16/9). Aceita "16/9", "4/3", etc. */
  aspectRatio?: string;
  /** Posição inicial do slider em % (0–100), padrão 50. */
  initial?: number;
  className?: string;
}

/**
 * Slider de comparação Antes / Depois — 60fps, sem dependências.
 *
 * Como funciona:
 *   - Imagem "depois" fica no fundo do container.
 *   - Imagem "antes" fica por cima, mascarada por clip-path que revela apenas
 *     de 0% até `position`% da largura.
 *   - Arrastar (mouse/touch) ou setas do teclado alteram `position`.
 *   - Updates de posição vão direto pro DOM via ref (nenhum re-render por
 *     movimento de mouse), mantendo 60fps mesmo em CPU modesta.
 */
export function BeforeAfterComparison({
  beforeImage,
  afterImage,
  beforeAlt = "Antes",
  afterAlt = "Depois",
  beforeLabel = "Antes",
  beforeSubLabel,
  afterLabel = "Depois",
  afterSubLabel,
  aspectRatio = "16/9",
  initial = 50,
  className = "",
}: BeforeAfterComparisonProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const beforeClipRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);
  const positionRef = useRef<number>(initial);
  const [ariaPos, setAriaPos] = useState<number>(initial);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Aplica a posição no DOM sem re-renderizar. O clip-path corta a imagem "antes"
  // do lado direito; o handle segue no eixo X. requestAnimationFrame agrupa updates
  // dentro de um mesmo frame — se o pointer disparar 200x por segundo, escrevemos
  // no DOM só a 60fps.
  const applyPosition = useCallback((pct: number) => {
    positionRef.current = pct;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const p = positionRef.current;
      if (beforeClipRef.current) {
        beforeClipRef.current.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      }
      if (handleRef.current) {
        handleRef.current.style.left = `${p}%`;
      }
    });
  }, []);

  const pctFromEvent = useCallback((clientX: number): number => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return positionRef.current;
    const x = clientX - rect.left;
    const pct = (x / rect.width) * 100;
    return Math.max(0, Math.min(100, pct));
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Só botão principal do mouse; toque e caneta sempre passam.
      if (e.pointerType === "mouse" && e.button !== 0) return;
      draggingRef.current = true;
      setDragging(true);
      // Captura no container (não no filho clicado), para o arraste continuar
      // mesmo quando o ponteiro sai da imagem ou passa por cima do handle.
      e.currentTarget.setPointerCapture?.(e.pointerId);
      applyPosition(pctFromEvent(e.clientX));
    },
    [applyPosition, pctFromEvent]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      applyPosition(pctFromEvent(e.clientX));
    },
    [applyPosition, pctFromEvent]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      // sincroniza state ARIA no fim do drag para leitores de tela
      setAriaPos(Math.round(positionRef.current));
    },
    []
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      const step = e.shiftKey ? 10 : 2;
      let next = positionRef.current;
      switch (e.key) {
        case "ArrowLeft":
          next = Math.max(0, positionRef.current - step);
          break;
        case "ArrowRight":
          next = Math.min(100, positionRef.current + step);
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = 100;
          break;
        default:
          return;
      }
      e.preventDefault();
      applyPosition(next);
      setAriaPos(Math.round(next));
    },
    [applyPosition]
  );

  useEffect(() => {
    applyPosition(initial);
    return () => {
      // Zera a marca de frame pendente: sem isso, no remount (Strict Mode)
      // applyPosition acha que já há um frame agendado e nunca mais desenha.
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-3xl bg-ink ring-1 ring-ink-line/70 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      } ${className}`}
      // pan-y: o arraste horizontal move o slider; o vertical continua rolando a página
      style={{ aspectRatio, touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* Depois (fundo) */}
      <div className="absolute inset-0">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
          draggable={false}
        />
      </div>

      {/* Antes (mascarada, por cima) */}
      <div ref={beforeClipRef} className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
          draggable={false}
        />
      </div>

      {/* Labels flutuantes */}
      <div className="pointer-events-none absolute left-5 bottom-5 z-10">
        <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream">
          {beforeLabel}
        </p>
        {beforeSubLabel && (
          <p className="mt-1 text-sm text-cream/70">{beforeSubLabel}</p>
        )}
      </div>
      <div className="pointer-events-none absolute right-5 bottom-5 z-10 text-right">
        <p className="font-lab text-[11px] sm:text-xs uppercase tracking-[0.24em] text-cream">
          {afterLabel}
        </p>
        {afterSubLabel && (
          <p className="mt-1 text-sm text-cream/70">{afterSubLabel}</p>
        )}
      </div>

      {/* Handle vertical */}
      <div
        ref={handleRef}
        className="pointer-events-none absolute top-0 bottom-0 z-20 will-change-transform"
        style={{ left: "50%", transform: "translateX(-50%)" }}
      >
        {/* Linha vertical */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-cream/70" />

        {/* Círculo interativo */}
        <button
          type="button"
          role="slider"
          aria-label="Deslize para comparar antes e depois da limpeza"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={ariaPos}
          aria-valuetext={`${ariaPos}% depois`}
          onKeyDown={onKeyDown}
          className="group pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-gold-agulha ring-2 ring-gold/80 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.6)] transition-[transform,box-shadow] duration-200 ease-out hover:scale-110 hover:shadow-[0_10px_40px_-5px_rgba(228,196,104,0.55)] focus-visible:scale-110"
        >
          {/* Ícone: duas setas apontando para os lados */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:scale-105"
          >
            <path
              d="M9 6 L3 12 L9 18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 6 L21 12 L15 18"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
