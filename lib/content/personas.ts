export type Persona = {
  slug: "colecionadores" | "djs" | "revenda";
  title: string;
  hook: string;
  body: string[];
  bullets: string[];
};

export const personas: Persona[] = [
  {
    slug: "colecionadores",
    title: "Colecionadores",
    hook: "Cada disco tem uma história. A sujeira não deveria fazer parte dela.",
    body: [
      "Você não compra vinil por conveniência — compra pelo objeto, pelo ritual, pela textura do som que só ele entrega. Faz sentido que a limpeza receba o mesmo cuidado que a curadoria da estante.",
      "O Clean Pro entra na rotina entre a compra em sebo (que quase sempre vem com décadas de poeira) e a primeira audição, sem risco para o rótulo ou para o sulco.",
    ],
    bullets: [
      "Seguro para discos raros e capas antigas",
      "pH neutro, sem resíduo, com aditivos antiestáticos",
      "Rende dezenas de aplicações por frasco",
    ],
  },
  {
    slug: "djs",
    title: "DJs",
    hook: "Disco riscado por mau uso, ok. Disco chiando por poeira acumulada, não precisava.",
    body: [
      "Set de vinil pede disco confiável — sem chiado inesperado no meio da pista, sem agulha pulando por causa de sujeira que dava pra ter evitado.",
      "Com o Kit de Limpeza para Viagem e a rotina em quatro etapas, o cuidado cabe na rotina de quem limpa entre uma pista e outra, não só em casa com tempo sobrando.",
    ],
    bullets: [
      "Kit compacto para viagens, feiras e eventos",
      "Reduz chiado por acúmulo de poeira/gordura",
      "Kit Premium com o dobro de solução para uso frequente",
    ],
  },
  {
    slug: "revenda",
    title: "Lojas, Sebos e Revenda",
    hook: "Disco limpo vende mais rápido — e por um preço melhor.",
    body: [
      "Acervo de segunda mão vive de reputação: cliente que compra um disco chiado uma vez não volta. Limpar o estoque antes de por à venda é diferença de margem, não só de estética.",
      "Trabalhamos com condições especiais de atacado para lojas de discos, sebos e selos que compram em volume — fale com a gente.",
    ],
    bullets: [
      "Condições de atacado para volume",
      "Aumenta percepção de valor no ponto de venda",
      "Suporte dedicado para revendedores",
    ],
  },
];
