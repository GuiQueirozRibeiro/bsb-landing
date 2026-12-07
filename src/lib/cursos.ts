// Catalogo dos cursos do Eng. Diogenes Suhett vendidos na Hotmart.
// Fonte unica: a landing, as paginas /cursos/[slug] e o JSON lido pelo app
// (/cursos/catalogo.json) saem daqui. Para trocar oferta ou link de compra,
// mude so o campo `checkout` do curso.
//
// Precos nao aparecem de proposito: mudam com as ofertas da Hotmart.

export type Categoria = "formacao" | "curso" | "aula" | "material";

export interface Curso {
  slug: string;
  codigoHotmart: string;
  titulo: string;
  /** Nome curto para cartoes pequenos. */
  tituloCurto: string;
  categoria: Categoria;
  /** Uma frase: o que a pessoa ganha. */
  chamada: string;
  /** Paragrafos do "sobre". */
  sobre: string[];
  /** O que voce aprende ou recebe. */
  itens: string[];
  paraQuem: string;
  /** Informacoes rapidas: formato, carga, certificado, acesso. */
  ficha: string[];
  checkout: string;
  capa: string;
  destaque?: boolean;
  /** Ordem na vitrine (menor primeiro). */
  ordem: number;
}

export const GARANTIA_DIAS = 7;

const hotmart = (codigo: string, oferta?: string) =>
  `https://pay.hotmart.com/${codigo}${oferta ? `?off=${oferta}` : ""}`;

export const CURSOS: Curso[] = [
  {
    slug: "metodo-sgp",
    codigoHotmart: "D102911875N",
    titulo: "Método SGP: Síndico Gestor de Patrimônio",
    tituloCurto: "Método SGP",
    categoria: "formacao",
    destaque: true,
    ordem: 1,
    chamada:
      "A formação de síndico profissional que une engenharia, direito e gestão, com certificado reconhecido pelo MEC.",
    sobre: [
      "O Método SGP prepara o síndico para cuidar do prédio como um gestor de patrimônio: saber o que fiscalizar numa obra, como se proteger juridicamente, como organizar as finanças e como conduzir pessoas e assembleias.",
      "O curso foi feito para quem está começando do zero e para quem já é síndico e quer trabalhar com mais segurança. Você não precisa ser engenheiro nem advogado.",
      "As aulas são on-line e o curso tem 90 horas, com declaração de validade emitida pela Faculdade Brasileira de Negócios Inovadores (FABRANI).",
    ],
    itens: [
      "Fiscalização de obras passo a passo, com os documentos da NBR 16280",
      "Manutenção preventiva pela NBR 5674 e inspeção predial pela NBR 16747",
      "Responsabilidade civil do síndico e como se proteger em assembleias",
      "Seguros do prédio e seguro de obra: como contratar e ler a apólice",
      "Finanças do condomínio, previsão orçamentária e controle de consumo",
      "Funcionários, terceirizados, fornecedores e mediação de conflitos",
      "Como conquistar e administrar mais de um condomínio",
    ],
    paraQuem:
      "Síndicos moradores, síndicos profissionais e quem quer começar na profissão.",
    ficha: [
      "Curso on-line de 90 horas",
      "Certificado reconhecido pelo MEC",
      "Grupo de alunos e suporte pelo WhatsApp",
      "Garantia de 7 dias",
    ],
    // Oferta da landing do curso (condicao Black Friday). Se a Hotmart
    // desativar a oferta, troque aqui por hotmart("D102911875N").
    checkout: hotmart("D102911875N", "w7crdj7n"),
    capa: "/cursos/metodo-sgp.jpg",
  },
  {
    slug: "formacao-mentoria",
    codigoHotmart: "D108378375H",
    titulo: "Formação de Síndico Profissional + Mentoria SGP",
    tituloCurto: "Formação + Mentoria",
    categoria: "formacao",
    ordem: 2,
    chamada:
      "O Método SGP completo mais um ano de acompanhamento ao vivo com os professores e o Eng. Diógenes.",
    sobre: [
      "É a formação completa do Método SGP, com certificado reconhecido pelo MEC, somada a um ano de acompanhamento. Você leva os casos reais do seu condomínio para os encontros e sai com um plano de ação.",
      "São 10 encontros de mentoria em grupo, ao vivo e on-line, a cada 15 dias, em turmas de até 30 alunos. Todos ficam gravados.",
      "A diferença no dia a dia é ter com quem contar: professores, síndicos experientes e um engenheiro ao seu lado durante o ano.",
    ],
    itens: [
      "Formação de Síndico Profissional do Método SGP, com certificado do MEC",
      "10 encontros de mentoria ao vivo, com estudos de casos reais",
      "Acesso por 1 ano, incluindo novas aulas e atualizações",
      "Grupo VIP no WhatsApp com os professores",
      "Suporte semanal pelo WhatsApp e dúvidas por e-mail",
      "Convites para eventos e descontos nos próximos cursos",
    ],
    paraQuem:
      "Quem quer seguir carreira como síndico profissional e prefere aprender com acompanhamento.",
    ficha: [
      "Curso on-line com mentoria ao vivo",
      "Certificado reconhecido pelo MEC",
      "Acesso por 1 ano",
      "Garantia de 7 dias",
    ],
    checkout: hotmart("D108378375H", "t6lt5n1l"),
    capa: "/cursos/formacao-mentoria.jpg",
  },
  {
    slug: "jornada-do-sindico",
    codigoHotmart: "L108325932W",
    titulo: "Jornada do Síndico",
    tituloCurto: "Jornada do Síndico",
    categoria: "curso",
    ordem: 3,
    chamada:
      "10 aulas práticas e 10 documentos prontos para administrar o condomínio do jeito certo desde o primeiro dia.",
    sobre: [
      "Um curso direto ao ponto para quem acabou de ser eleito, para quem pensa em ser síndico e para quem já está no cargo e quer organizar a gestão.",
      "Cada aula vem com um documento pronto para aplicar no seu prédio. No fim, você monta o seu plano de gestão para um ano.",
    ],
    itens: [
      "Responsabilidade civil do síndico e as primeiras ações",
      "Auto de Vistoria Gerencial",
      "Documentos e proteção jurídica do síndico",
      "Manutenções e inspeção predial",
      "Onde investir primeiro",
      "Obras e serviços de engenharia",
      "Combate a incêndio",
      "Veículos elétricos, patinetes e eletromobilidade",
      "Liderança e assembleias",
      "Seu plano de gestão para um ano",
    ],
    paraQuem: "Síndicos recém-eleitos, síndicos em exercício e futuros síndicos.",
    ficha: [
      "Curso on-line com 10 aulas",
      "10 documentos prontos",
      "Acesso por 6 meses",
      "Garantia de 7 dias",
    ],
    checkout: hotmart("L108325932W", "11hm5d54"),
    capa: "/cursos/jornada-do-sindico.jpg",
  },
  {
    slug: "aula-nbr-16280",
    codigoHotmart: "W101471410P",
    titulo: "Aula de Fiscalização de Obras para Síndicos (NBR 16280)",
    tituloCurto: "Fiscalização de Obras (NBR 16280)",
    categoria: "aula",
    ordem: 4,
    chamada:
      "Como controlar reformas nas unidades e nas áreas comuns sem correr risco.",
    sobre: [
      "A NBR 16280 diz como as reformas devem ser autorizadas e acompanhadas no condomínio. Nesta aula você aprende a aplicar a norma no seu prédio, do pedido do morador ao fim da obra.",
      "Você também aprende a conferir se uma ART é verdadeira e a saber quais obras precisam dela.",
    ],
    itens: [
      "Quais obras precisam de ART ou RRT",
      "Como verificar se uma ART é autêntica",
      "Plano de gestão de obras da NBR 16280 pronto para aplicar",
    ],
    paraQuem: "Síndicos, conselheiros e administradoras.",
    ficha: ["Aula on-line", "Material para aplicar no prédio", "Garantia de 7 dias"],
    checkout: hotmart("W101471410P"),
    capa: "/cursos/aula-nbr-16280.jpg",
  },
  {
    slug: "aula-auto-de-vistoria",
    codigoHotmart: "U101938722F",
    titulo: "Aula: Auto de Vistoria Predial e Gerencial para Síndicos",
    tituloCurto: "Auto de Vistoria",
    categoria: "aula",
    ordem: 5,
    chamada:
      "O documento que mostra a situação real do prédio quando você assume e protege a sua gestão.",
    sobre: [
      "Ao assumir um condomínio, o síndico responde pelo que encontra. O Auto de Vistoria registra tudo: saldo das contas, estado do prédio e histórico de manutenções.",
      "Nesta aula você aprende a fazer esse levantamento e a usar o documento para corrigir o rumo durante o mandato.",
    ],
    itens: [
      "Como usar o Auto de Vistoria para assumir a gestão com segurança",
      "Como aplicar o documento para corrigir a rota durante o mandato",
      "Por que ele protege você e o patrimônio do condomínio",
    ],
    paraQuem: "Síndicos que estão assumindo um condomínio ou trocando de administradora.",
    ficha: ["Aula on-line", "Modelo de Auto de Vistoria", "Garantia de 7 dias"],
    checkout: hotmart("U101938722F"),
    capa: "/cursos/aula-auto-de-vistoria.jpg",
  },
  {
    slug: "aula-posicionamento-lideranca",
    codigoHotmart: "T101498291Y",
    titulo: "Aula de Posicionamento e Liderança para Síndicos",
    tituloCurto: "Posicionamento e Liderança",
    categoria: "aula",
    ordem: 6,
    chamada:
      "Como aprovar obras, apresentar o orçamento e lidar com conflitos entre moradores.",
    sobre: [
      "Boa parte do trabalho do síndico é convencer: aprovar uma obra, explicar a previsão orçamentária, resolver uma briga entre vizinhos.",
      "Esta aula mostra como se comunicar com os moradores para que a sua gestão seja ouvida e respeitada.",
    ],
    itens: [
      "Como apresentar e aprovar obras em assembleia",
      "Como montar uma previsão orçamentária clara",
      "Como resolver conflitos entre moradores",
      "Comunicação que reforça a sua autoridade",
    ],
    paraQuem: "Síndicos que enfrentam resistência em assembleias.",
    ficha: ["Aula on-line", "Garantia de 7 dias"],
    checkout: hotmart("T101498291Y"),
    capa: "/cursos/aula-posicionamento-lideranca.jpg",
  },
  {
    slug: "roteiro-assembleia-obras",
    codigoHotmart: "P102199263A",
    titulo: "Roteiro de Assembleia para Implantar a Fiscalização de Obras",
    tituloCurto: "Roteiro de Assembleia",
    categoria: "material",
    ordem: 7,
    chamada:
      "Do edital à ata: o passo a passo para aprovar a fiscalização de obras numa única assembleia.",
    sobre: [
      "Aprovar regras de obra costuma gerar discussão. Este roteiro conduz a assembleia do edital ao registro em ata, com a ordem das falas e os pontos de votação.",
      "Inclui uma minuta pronta para aprovar a política de fiscalização de obras do condomínio.",
    ],
    itens: [
      "Modelo de edital de convocação",
      "Sequência de falas e pontos de decisão",
      "Minuta da política de fiscalização de obras",
      "Texto para o registro em ata",
    ],
    paraQuem: "Síndicos que querem implantar regras de obra no condomínio.",
    ficha: ["Material on-line", "Minuta pronta", "Garantia de 7 dias"],
    checkout: hotmart("P102199263A"),
    capa: "/cursos/roteiro-assembleia-obras.jpg",
  },
  {
    slug: "ebook-leitura-balancete",
    codigoHotmart: "Q108533832K",
    titulo: "E-book: Leitura de Balancete para Síndicos",
    tituloCurto: "Leitura de Balancete",
    categoria: "material",
    ordem: 8,
    chamada:
      "Aprenda a conferir o balancete do condomínio sem precisar ser contador.",
    sobre: [
      "Escrito pelo Eng. Diógenes Suhett com a prof.ª Gabriela Souza, da Facilite Gestão Condominial.",
      "Você aprende a abrir o balancete, conferir se a conta fecha com o extrato, entender receitas, despesas, impostos retidos e certidões, e saber o que perguntar por escrito à administradora.",
    ],
    itens: [
      "Como conferir o balancete com o extrato bancário",
      "Receitas, despesas, impostos retidos e certidões negativas",
      "O que perguntar à administradora",
      "Exercícios e roteiro mensal de análise",
      "Modelo de parecer do conselho",
    ],
    paraQuem: "Síndicos e conselheiros fiscais.",
    ficha: ["E-book on-line", "Exercícios e modelos", "Garantia de 7 dias"],
    checkout: hotmart("Q108533832K"),
    capa: "/cursos/ebook-leitura-balancete.jpg",
  },
];

export const CURSOS_ORDENADOS = [...CURSOS].sort((a, b) => a.ordem - b.ordem);

export const cursoPorSlug = (slug: string) => CURSOS.find((c) => c.slug === slug);

export const NOME_CATEGORIA: Record<Categoria, string> = {
  formacao: "Formação",
  curso: "Curso",
  aula: "Aula",
  material: "Material",
};

export const AUTOR = {
  nome: "Eng. Diógenes Suhett",
  bio: "Engenheiro civil e escritor, especializado em Engenharia Condominial. Atua em obras, perícias, inspeções prediais e gestão preventiva, e dedica a carreira a orientar síndicos na proteção do patrimônio. É autor do livro Engenharia Condominial: como fiscalizar as obras do seu condomínio mesmo sem ser engenheiro e criador do Método Síndico Gestor de Patrimônio.",
  numeros: [
    { valor: "Desde 2014", texto: "ao lado de síndicos" },
    { valor: "+3 mil", texto: "alunos e participantes de palestras" },
    { valor: "4.800 h", texto: "de fiscalização de obras" },
  ],
};
