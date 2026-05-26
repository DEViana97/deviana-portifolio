export type ExperienceItem = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export const experienceItems: ExperienceItem[] = [
  {
    title: "Desenvolvedor Front-end",
    organization: "STB Tecnologias",
    period: "05/2023 - 05/2026",
    description:
      "Atuação com Next.js no desenvolvimento de interfaces modernas e responsivas, traduzindo design e requisitos de negócio em componentes reutilizáveis e eficientes com React.",
  },
  {
    title: "Análise e Desenvolvimento de Sistemas",
    organization: "Formação Acadêmica",
    period: "2023 - 2025",
    description:
      "Formação focada em desenvolvimento de software, engenharia de requisitos e fundamentos para construção de produtos digitais.",
  },
  {
    title: "Participação em Comunidades",
    organization: "Discord e Telegram",
    period: "Ativo",
    description:
      "Interação frequente com a comunidade de tecnologia, ajudando outros devs e trocando conhecimento sobre temas que domina.",
  },
  {
    title: "Idioma",
    organization: "Inglês Intermediário",
    period: "Em evolução",
    description:
      "Leitura técnica e comunicação para estudos, documentação e colaboração em contexto de desenvolvimento.",
  },
];
