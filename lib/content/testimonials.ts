export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  /** Opcionais — exibidos quando disponíveis. */
  photo?: string;
  date?: string;
  verificationUrl?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rafael Marcone",
    role: "Colecionador",
    quote:
      "Testei vários produtos e o Vinil Vivo Clean Pro é simplesmente outro nível. Meus discos nunca soaram tão bem.",
  },
  {
    name: "Mariana Sotto Dias",
    role: "DJ Profissional",
    quote:
      "Uso a solução Vinil Vivo Clean Pro em todos os meus sets. A diferença na qualidade sonora é perceptível na hora.",
  },
  {
    name: "Pedro Lucas",
    role: "Proprietário de Sebo",
    quote:
      "Passei a usar o spray Vinil Vivo Clean Pro no estoque da loja. Os clientes percebem a qualidade na hora de ouvir.",
  },
];
