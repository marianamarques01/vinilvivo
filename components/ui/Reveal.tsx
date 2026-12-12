"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fade + rise-on-scroll com um único IntersectionObserver por instância.
 * Duração: 240ms. Uma vez visível, o observer é liberado.
 * Sob prefers-reduced-motion, tudo é montado já visível — sem transições, sem observer.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  y = 12,
}: {
  children: ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  /** Delay em ms — combine com stagger em listas */
  delay?: number;
  className?: string;
  /** Distância vertical inicial em px */
  y?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    if (media.matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    // Se o elemento já entrou ou passou pelo viewport quando hidratamos (o usuário
    // rolou rápido, ou está com scroll restaurado), marcar como visível imediatamente
    // — o observer sozinho não dispara para elementos que estão acima do viewport.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }
    if (rect.bottom <= 0) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        }
      },
      // rootMargin generoso: dispara quando o elemento chega a 200px antes de
      // entrar no viewport, para o fade acontecer antes do usuário rolar até ele.
      { rootMargin: "200px 0px 200px 0px", threshold: 0 }
    );
    obs.observe(el);

    // Fallback duro: se por algum motivo o observer nunca dispara (layout shift,
    // fonte carregando, browser hostil), garante que o conteúdo apareça — nunca
    // devemos esconder conteúdo por causa de uma animação que falhou.
    const failsafe = window.setTimeout(() => {
      setVisible(true);
      obs.disconnect();
    }, 2500);

    return () => {
      obs.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  const style = reduced
    ? undefined
    : {
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        // Delay dentro do shorthand: misturar `transition` com `transitionDelay`
        // faz o React avisar (e pode perder o delay num re-render).
        transition: `opacity 240ms ease-out ${delay}ms, transform 240ms ease-out ${delay}ms`,
        willChange: "opacity, transform",
      };

  const TagAny = Tag as unknown as React.ElementType;
  return (
    <TagAny ref={ref} style={style} className={className}>
      {children}
    </TagAny>
  );
}
