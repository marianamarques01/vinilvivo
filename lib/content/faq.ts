export type FaqItem = {
  question: string;
  /** Quebras de linha (\n) são preservadas na renderização — usadas para listas. */
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "O que é Vinil Vivo Clean Pro?",
    answer:
      "Vinil Vivo Clean Pro é uma solução premium desenvolvida para limpeza profunda e segura de discos de vinil. Sua fórmula avançada remove poeira, resíduos acumulados e contaminantes microscópicos que comprometem a qualidade sonora.",
  },
  {
    question: "Qual a fórmula de Vinil Vivo Clean Pro?",
    answer:
      "Vinil Vivo Clean Pro é composto por agente tensoativo de alta precisão, água desmineralizada, álcool isopropílico farmacêutico, agente volátil antiestático e composto fungicida.",
  },
  {
    question: "O produto é seguro para meus discos?",
    answer:
      "Sim. A fórmula foi desenvolvida especificamente para vinil, respeitando a integridade dos sulcos e do material. Quando utilizado conforme as instruções, não causa danos nem desgaste.",
  },
  {
    question: "Ele realmente melhora o som?",
    answer:
      "Sim. Ao remover sujeira e partículas presas nos sulcos, o produto reduz ruídos indesejados como chiados e estalos causados por contaminação superficial, proporcionando reprodução mais limpa e definida.\n\nObs.: Ruídos causados por desgaste físico do disco podem ser amenizados, mas não totalmente eliminados.",
  },
  {
    question: "Posso usar em discos antigos ou raros?",
    answer:
      "Sim. É altamente recomendado para colecionadores e audiófilos que desejam preservar discos valiosos e manter a melhor performance sonora possível.\n\nObs.: o produto não é recomendado para discos de goma-laca/78 rpm, salvo indicação específica de compatibilidade.",
  },
  {
    question: "O que uma boa limpeza pode ajudar a remover?",
    answer:
      "A solução Vinil Vivo atua sobre aquilo que pode ser melhorado por meio de uma limpeza adequada, respeitando sempre as condições físicas de cada LP, como:\n• Poeira\n• Gordura e marcas de manuseio\n• Resíduos acumulados\n• Sujeiras aderidas aos sulcos\n• Parte dos contaminantes responsáveis por ruídos durante a reprodução\n\nA limpeza periódica também contribui para preservar a agulha e manter melhores condições de reprodução.",
  },
  {
    question: "E o que o produto não consegue resolver?",
    answer:
      "A limpeza não recupera danos físicos permanentes no disco, como:\n• Arranhões\n• Desgaste dos sulcos\n• Deformações\n• Defeitos de prensagem\n• Danos provocados por agulha desgastada\n• Problemas decorrentes de regulagem inadequada do toca-discos",
  },
  {
    question: "O produto deixa resíduos?",
    answer:
      "Não. A fórmula possui secagem limpa e não deixa marcas quando aplicado corretamente.",
  },
  {
    question: "A agulha também precisa de limpeza?",
    answer:
      "Sim, com certeza. A agulha entra diretamente em contato com os sulcos e pode acumular partículas ao longo das reproduções. Por isso, sua limpeza periódica é parte importante da conservação do sistema de reprodução. A combinação da Solução Vinil Vivo + Escova Stylus, disponível no Kit Cuidado Premium, permite realizar esse cuidado de maneira simples e precisa.",
  },
  {
    question: "Quanto rende o frasco de 100 ml?",
    answer:
      "O rendimento varia conforme a frequência de uso, mas o frasco de 100 ml proporciona dezenas de aplicações, oferecendo excelente custo-benefício para colecionadores.",
  },
  {
    question: "Pode ser usado junto com limpeza ultrassônica?",
    answer:
      "Sim. A Vinil Vivo Clean Pro pode ser utilizada como manutenção regular entre limpezas profundas ou como complemento ao processo de limpeza ultrassônica profissional.",
  },
];
