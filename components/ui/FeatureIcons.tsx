/**
 * Ícones desenhados especificamente para a marca — linha fina (stroke 1),
 * grade 96×96, hairline elegante para escalar como âncora visual grande
 * (não como pictograma pequeno de UI). Nada de biblioteca genérica.
 */

type IconProps = {
  className?: string;
};

const commonProps = {
  viewBox: "0 0 96 96",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Fórmula neutra — 4 átomos em balanço, com "pH 7" como âncora tipográfica ao lado */
export function IconMolecule({ className = "" }: IconProps) {
  return (
    <svg {...commonProps} className={className} width="96" height="96">
      {/* átomos + ligações */}
      <circle cx="30" cy="34" r="5" />
      <circle cx="60" cy="26" r="5" />
      <circle cx="66" cy="60" r="5" />
      <circle cx="34" cy="66" r="5" />
      <path d="M34.5 37.5 L55.5 28.5" />
      <path d="M60.5 30.5 L65.5 55.5" />
      <path d="M62 63 L38 65.5" />
      <path d="M31 39 L33 61" />
      {/* traço fantasma para dar profundidade */}
      <path d="M30 34 L60 26" opacity="0.35" />
      <path d="M60 26 L66 60" opacity="0.35" />
      {/* faixa de pH sutil na base */}
      <line x1="18" y1="82" x2="78" y2="82" opacity="0.5" />
      <circle cx="48" cy="82" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Gota evaporando — a gota principal + 3 vapores subindo, cada um mais tênue que o anterior */
export function IconDropEvap({ className = "" }: IconProps) {
  return (
    <svg {...commonProps} className={className} width="96" height="96">
      <path d="M36 78 C 22 78, 18 62, 26 48 C 30 41, 34 30, 34 22 C 34 30, 38 41, 42 48 C 50 62, 46 78, 36 78 Z" />
      {/* vapores ascendentes com opacidades escalonadas */}
      <path d="M62 62 C 65 57, 67 51, 65 46" opacity="0.9" />
      <path d="M70 70 C 74 64, 77 56, 75 50" opacity="0.65" />
      <path d="M78 78 C 82 71, 86 62, 84 56" opacity="0.4" />
      {/* micro respingos, quase invisíveis */}
      <circle cx="66" cy="40" r="0.8" fill="currentColor" stroke="none" opacity="0.6" />
      <circle cx="76" cy="44" r="0.8" fill="currentColor" stroke="none" opacity="0.4" />
    </svg>
  );
}

/** Rendimento — frasco com marcações de nível + tick de contador ascendente */
export function IconYield({ className = "" }: IconProps) {
  return (
    <svg {...commonProps} className={className} width="96" height="96">
      {/* frasco */}
      <rect x="30" y="12" width="20" height="8" rx="1.5" />
      <path d="M32 20 h16 v6 h2 v6 c0 2 -2 3 -4 4 v36 c0 4 4 6 8 6 h-28 c4 0 8 -2 8 -6 v-36 c-2 -1 -4 -2 -4 -4 v-6 h2 v-6 Z" />
      {/* marcações de nível */}
      <line x1="30" y1="70" x2="50" y2="70" opacity="0.5" />
      <line x1="30" y1="60" x2="46" y2="60" opacity="0.3" />
      <line x1="30" y1="50" x2="46" y2="50" opacity="0.2" />
      {/* faixa vertical do contador à direita */}
      <line x1="66" y1="26" x2="66" y2="76" opacity="0.4" />
      <line x1="63" y1="30" x2="69" y2="30" />
      <line x1="63" y1="46" x2="69" y2="46" opacity="0.7" />
      <line x1="63" y1="62" x2="69" y2="62" opacity="0.4" />
      <line x1="63" y1="76" x2="69" y2="76" opacity="0.2" />
      {/* seta ascendente */}
      <path d="M72 74 L72 32" opacity="0.7" />
      <path d="M69 36 L72 30 L75 36" opacity="0.7" />
    </svg>
  );
}
