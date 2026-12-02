export const imagens = {
  hero: "/assets/aistudio/banner-hero_dcc62e9e.png",
  sobre: "/assets/aistudio/Tranquil_Modern_Facial_Treatment_c9c6d32a.png",
  sobreDetalhe:
    "/assets/aistudio/Modern_Est_tica_Avan_ada_Clinic_Interior_c49b8987.png",
  profissional:
    "/assets/aistudio/496737297_18304584481241584_776980455037336937_n_6fb0397b.jpg",
  galeria1:
    "/assets/aistudio/Modern_Est_tica_Avan_ada_Clinic_Interior_c49b8987.png",
  galeria2: "/assets/aistudio/Tranquil_Modern_Facial_Treatment_c9c6d32a.png",
  galeria3: "/assets/aistudio/496522667_18304584469241584_3418862921075965167_n_b4eefce6.jpg",
  lavieen: "",
  bioestimulador: "",
  botox: "",
  preenchimento: "",
  skinbooster: "",
  microagulhamento: "",
  exossomos: "",
  faceLift4d: "",
  perfiloplastia: "",
  harmonizacao: "",
  regenerativaDestaque:
    "/assets/aistudio/491432185_650695584515511_5685547210719504330_n_fa00d2ae.jpg",
  resultado1:
    "/assets/aistudio/Neutral_Minimalist_Skincare_Before_and_After_Instagram_Post_532606d0.png",
  resultado2:
    "/assets/aistudio/Simple_Photocentric_Before_and_After_Instagram_Post__1__9f3eab90.png",
  resultado3:
    "/assets/aistudio/Simple_Photocentric_Before_and_After_Instagram_Post_8734f168.png",
  resultado4:
    "/assets/aistudio/Beige_White_Minimlasit_Before_After_Beauty_Skincare_Your_Story_3b045765.png",
  eventoJantar1:
    "/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.19.06_PM__1__257999fa.jpeg",
  eventoJantar2:
    "/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.19.06_PM_b72148e4.jpeg",
  eventoJantar3:
    "/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.19.08_PM_cbab2914.jpeg",
  eventoJantar4:
    "/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.19.09_PM_08be35a9.jpeg",
  eventoJantar5:
    "/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.19.08_PM__2__1f4214b0.jpeg",
};

export type ProcedureCategory =
  | "Injetáveis"
  | "Regenerativos"
  | "Tecnologias"
  | "Corporais"
  | "Todos";

export interface ProcedureItem {
  id: string;
  name: string;
  category: Exclude<ProcedureCategory, "Todos" | "Corporais">;
  description: string;
  image: string;
  imageAlt: string;
}

export interface BodyProtocolItem {
  id: string;
  group: "Protocolos Regenerativos" | "Procedimentos Corporais";
  name: string;
  description: string;
}

export interface AboutMetric {
  id: string;
  value: string;
  label: string;
}

export interface ResultCase {
  id: string;
  procedureLegend: string;
  description?: string;
  combinedImage?: string;
  combinedImageAlt?: string;
  fitMode?: "cover" | "contain";
  beforeImage?: string;
  beforeImageAlt?: string;
  afterImage?: string;
  afterImageAlt?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface EventPhoto {
  src: string;
  alt: string;
}

export interface EventItem {
  id: string;
  date: string;
  title: string;
  subtitle?: string;
  description: string;
  photos?: EventPhoto[];
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ClinicUnit {
  id: string;
  city: string;
  label: string;
  placeName: string;
  address: string;
  complement?: string;
  directionsLabel?: string;
  directionsUrl?: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "Clínica de Estética Avançada Dra. Vera Cordeiro",
    shortName: "Dra. Vera Cordeiro",
    tagline: "Estética Avançada · Centro de saúde e beleza",
    category: "Centro de saúde e beleza",
    logoUrl: "",
    metaTitle:
      "Estética Avançada em Belém · Dra. Vera Cordeiro | Ciência, Saúde e Beleza Natural",
    metaDescription:
      "Clínica de Estética Avançada Dra. Vera Cordeiro em Belém e Capanema. Laser Lavieen, Botox, Bioestimuladores, Preenchimento, Exossomos e Harmonização Facial.",
  },

  colors: {
    primary: "#C4A265",
    primaryHover: "#B18E52",
    primaryActive: "#8F6E39",
    obsidian: "#15100D",
    brown: "#2A1912",
    brownHover: "#3B241B",
    beige: "#E7DFD3",
    beigeSoft: "#F6F1EA",
    champagne: "#ECE2D2",
    sand: "#DDD1C0",
    white: "#FEFCF9",
    surface: "#F9F6F1",
    border: "#EAE2D7",
    text: "#1F1814",
    textSecondary: "#3E332C",
    textMuted: "#5C4E45",
    error: "#B94A48",
    success: "#46694C",
  },

  contact: {
    phoneDisplay: "(91) 98038-4099",
    whatsappNumber: "5591980384099",
    whatsappDefaultMessage:
      "Olá! Vim pelo site e gostaria de agendar uma avaliação.",
    whatsappFloatingLabel: "WhatsApp",
    instagramHandle: "@esteticadraveracordeiro",
    instagramUrl: "https://www.instagram.com/esteticadraveracordeiro",
    coordinates: {
      lat: -1.3699,
      lng: -48.4464,
    },
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Parque+Office+Rodovia+Augusto+Montenegro+4300+Belem+PA&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=-1.3699,-48.4464",
    units: [
      {
        id: "belem",
        city: "Belém",
        label: "Unidade Belém · Parque Office",
        placeName: "Parque Office",
        address: "Rod. Augusto Montenegro, 43000 - Parque Verde",
        complement: "Belém - PA · CEP 66635-110 · Plus Code: JHF5+HG",
        directionsLabel: "Como chegar",
        directionsUrl:
          "https://www.google.com/maps/dir/?api=1&destination=-1.3699,-48.4464",
      },
      {
        id: "capanema",
        city: "Capanema",
        label: "Unidade Capanema · Medicine Imagem",
        placeName: "Medicine Imagem",
        address: "Atendimento na Medicine Imagem · Capanema - PA",
        complement: "Consulte endereço completo e agenda pelo WhatsApp",
      },
    ] as ClinicUnit[],
    inclusionBadges: [
      "Espaço que acolhe a comunidade LGBTQ+",
      "Empresa de empreendedoras",
    ],
  },

  legal: {
    professionalTitle: "Dra. Vera Cordeiro · Biomédica Esteta, Mestra e Doutoranda",
    copyrightYear: "2026",
    copyrightText: "Todos os direitos reservados.",
  },

  navigation: {
    homeLabel: "Início",
    skipToContentLabel: "Ir para o conteúdo principal",
    ctaLabel: "Agendar avaliação",
    links: [
      { label: "Procedimentos", href: "#servicos" },
      { label: "Regenerativa e Corporais", href: "#corporais" },
      { label: "Antes e Depois", href: "#resultados" },
      { label: "Sobre", href: "#sobre" },
      { label: "Eventos", href: "#eventos" },
      { label: "Localização", href: "#agendamento" },
    ] as NavLinkItem[],
  },

  hero: {
    image: imagens.hero,
    imageAlt:
      "Dra. Vera Cordeiro realizando atendimento estético facial na Clínica de Estética Avançada",
    eyebrow: "Centro de saúde e beleza · Belém e Capanema",
    headline: "Ciência, saúde e beleza natural em cada detalhe",
    description:
      "Clínica de Estética Avançada Dra. Vera Cordeiro. 9 anos de experiência unindo ciência, saúde e cuidado individual em cada atendimento.",
    primaryCta: "Agendar avaliação",
    secondaryCta: "Conhecer procedimentos",
    stripItems: [
      "Biomédica Esteta, Mestra e Doutoranda",
      "9 anos de experiência",
      "Atendimento em Belém e Capanema",
    ],
  },

  services: {
    eyebrow: "Procedimentos Faciais",
    title: "Tecnologias e tratamentos para saúde e harmonia facial",
    subtitle:
      "Protocolos conduzidos após avaliação presencial para respeitar seus traços e a fisiologia da pele.",
    ctaLabel: "Agendar avaliação",
    categories: [
      "Injetáveis",
      "Regenerativos",
      "Tecnologias",
      "Corporais",
      "Todos",
    ] as ProcedureCategory[],
    items: [
      {
        id: "laser-lavieen",
        name: "Laser Lavieen",
        category: "Tecnologias",
        description:
          "Laser fracionado não ablativo voltado à uniformização de textura, poros e luminosidade da pele.",
        image: imagens.lavieen,
        imageAlt: "Procedimento com Laser Lavieen na Clínica Dra. Vera Cordeiro",
      },
      {
        id: "bioestimulador-colageno",
        name: "Bioestimulador de colágeno",
        category: "Regenerativos",
        description:
          "Estímulo gradual da produção natural de colágeno para firmeza e sustentação facial.",
        image: imagens.bioestimulador,
        imageAlt: "Aplicação de bioestimulador de colágeno facial",
      },
      {
        id: "botox",
        name: "Botox",
        category: "Injetáveis",
        description:
          "Aplicação de toxina botulínica para suavizar linhas de expressão preservando a naturalidade.",
        image: imagens.botox,
        imageAlt: "Aplicação de toxina botulínica na Clínica Dra. Vera Cordeiro",
      },
      {
        id: "preenchimento",
        name: "Preenchimento",
        category: "Injetáveis",
        description:
          "Ácido hialurônico para reposição de volume e definição de contornos com equilíbrio.",
        image: imagens.preenchimento,
        imageAlt: "Preenchimento facial com ácido hialurônico",
      },
      {
        id: "skinbooster",
        name: "Skinbooster",
        category: "Injetáveis",
        description:
          "Hidratação injetável profunda para melhorar viço, elasticidade e maciez da pele.",
        image: imagens.skinbooster,
        imageAlt: "Hidratação profunda com Skinbooster",
      },
      {
        id: "microagulhamento",
        name: "Microagulhamento",
        category: "Regenerativos",
        description:
          "Estímulo mecânico controlado para renovação cutânea, melhora de textura e cicatrizes.",
        image: imagens.microagulhamento,
        imageAlt: "Sessão de microagulhamento facial",
      },
      {
        id: "exossomos",
        name: "Exossomos",
        category: "Regenerativos",
        description:
          "Ativos biotecnológicos voltados à regeneração celular e recuperação da qualidade da pele.",
        image: imagens.exossomos,
        imageAlt: "Tratamento estético regenerativo com exossomos",
      },
      {
        id: "face-lift-4d",
        name: "Face Lift 4D",
        category: "Tecnologias",
        description:
          "Protocolo combinado para suporte estrutural e melhora global da firmeza facial.",
        image: imagens.faceLift4d,
        imageAlt: "Protocolo Face Lift 4D em consultório",
      },
      {
        id: "perfiloplastia",
        name: "Perfiloplastia",
        category: "Injetáveis",
        description:
          "Planejamento harmônico do perfil facial considerando proporções de nariz, lábios e queixo.",
        image: imagens.perfiloplastia,
        imageAlt: "Avaliação e planejamento de perfiloplastia",
      },
      {
        id: "harmonizacao-facial",
        name: "Harmonização facial",
        category: "Injetáveis",
        description:
          "Conjunto de técnicas individualizadas para equilibrar proporções mantendo sua identidade.",
        image: imagens.harmonizacao,
        imageAlt: "Harmonização facial respeitando os traços naturais",
      },
    ] as ProcedureItem[],
  },

  bodyTreatments: {
    eyebrow: "Estética Regenerativa e Corporais",
    title: "Protocolos regenerativos e tratamentos corporais",
    subtitle:
      "Associações desenvolvidas para regeneração tecidual, qualidade da pele e cuidado corporal com acompanhamento profissional.",
    featuredImage: imagens.regenerativaDestaque,
    featuredImageAlt:
      "Protocolos de estética regenerativa e cuidados corporais na Clínica Dra. Vera Cordeiro",
    ctaLabel: "Agendar avaliação",
    items: [
      {
        id: "microagulhamento-exossomos",
        group: "Protocolos Regenerativos",
        name: "Microagulhamento + Exossomos",
        description:
          "Associação entre indução percutânea controlada e exossomos para apoiar a renovação da pele.",
      },
      {
        id: "lavieen-exossomos",
        group: "Protocolos Regenerativos",
        name: "Lavieen + Exossomos",
        description:
          "Combinação entre laser fracionado não ablativo e ativos regenerativos voltada à textura e ao viço.",
      },
      {
        id: "bioestimulador-corporal",
        group: "Procedimentos Corporais",
        name: "Bioestimulador de colágeno corporal",
        description:
          "Aplicação voltada à firmeza e sustentação cutânea em áreas corporais com flacidez leve a moderada.",
      },
      {
        id: "gordura-localizada",
        group: "Procedimentos Corporais",
        name: "Tratamentos para gordura localizada",
        description:
          "Protocolos planejados após avaliação corporal para auxiliar na redução de medidas de forma segura.",
      },
      {
        id: "pele-e-celulite",
        group: "Procedimentos Corporais",
        name: "Tratamentos para pele e celulite",
        description:
          "Abordagens combinadas para melhorar a uniformidade da pele e suavizar irregularidades do contorno.",
      },
    ] as BodyProtocolItem[],
  },

  results: {
    mostrarAntesDepois: true,
    eyebrow: "Antes e Depois · Galeria",
    title: "Acompanhamento de evoluções e ambiente da clínica",
    subtitle:
      "Registros reais de atendimentos clínicos comparando a evolução de cada protocolo e o ambiente da Dra. Vera Cordeiro.",
    beforeLabel: "Antes",
    afterLabel: "Depois",
    disclaimer: "Resultados podem variar de pessoa para pessoa.",
    emptySlotLabel: "Espaço reservado para foto",
    cases: [
      {
        id: "case-bioestimulador-firmeza",
        procedureLegend:
          "Bioestimulador de colágeno · Firmeza e qualidade da pele",
        description:
          "Comparativo facial evidenciando melhora na firmeza, textura e sustentação do terço médio e inferior da face.",
        combinedImage: imagens.resultado1,
        combinedImageAlt:
          "Antes e depois de bioestimulador de colágeno mostrando melhora de firmeza e contorno facial",
        fitMode: "cover",
      },
      {
        id: "case-botox-olhos",
        procedureLegend: "Botox · Região ao redor dos olhos",
        description:
          "Suavização das linhas de expressão periorbitais após marcação anatômica individualizada, preservando a naturalidade do olhar.",
        combinedImage: imagens.resultado2,
        combinedImageAlt:
          "Antes e depois de toxina botulínica na região dos olhos com marcação clínica",
        fitMode: "cover",
      },
      {
        id: "case-botox-testa",
        procedureLegend: "Botox · Linhas de expressão na testa",
        description:
          "Acompanhamento antes e depois na região frontal, promovendo suavização das linhas e aspecto mais descansado.",
        combinedImage: imagens.resultado3,
        combinedImageAlt:
          "Antes e depois de toxina botulínica na região da testa",
        fitMode: "cover",
      },
      {
        id: "case-preenchimento-harmonizacao",
        procedureLegend:
          "Preenchimento e Harmonização facial · Olheiras e sulcos",
        description:
          "Registro comparativo com foco em sustentação da região infraorbital, suavização de sulcos e equilíbrio facial.",
        combinedImage: imagens.resultado4,
        combinedImageAlt:
          "Antes e depois de preenchimento e harmonização facial em região de olheiras e sulcos",
        fitMode: "contain",
      },
    ] as ResultCase[],
    galleryHeading: "Espaço e atendimento",
    galleryPhotos: [
      {
        id: "gal-consultorio",
        src: imagens.galeria1,
        alt: "Sala de atendimento da Clínica Dra. Vera Cordeiro em Belém",
        caption: "Consultório preparado para atendimentos individuais",
      },
      {
        id: "gal-atendimento",
        src: imagens.galeria2,
        alt: "Procedimento facial conduzido com protocolos de biossegurança",
        caption: "Atendimento presencial com rigor técnico e acolhimento",
      },
      {
        id: "gal-profissional",
        src: imagens.galeria3,
        alt: "Dra. Vera Cordeiro no consultório da clínica",
        caption: "Dra. Vera Cordeiro · Biomédica Esteta, Mestra e Doutoranda",
      },
    ] as GalleryPhoto[],
  },

  about: {
    eyebrow: "Sobre a Especialista",
    title: "Ciência, saúde e beleza natural em cada atendimento",
    description:
      "A Clínica de Estética Avançada Dra. Vera Cordeiro reúne 9 anos de experiência em um trabalho pautado por base científica, escuta atenta e respeito à individualidade. Com atendimento presencial em Belém e Capanema, cada plano é construído após avaliação cuidadosa para promover saúde da pele e beleza natural.",
    pillars: [
      "9 anos de experiência em estética avançada.",
      "Formação continuada: Biomédica Esteta, Mestra e Doutoranda.",
      "Atendimento presencial nas unidades de Belém e Capanema.",
    ],
    mainImage: imagens.sobre,
    mainImageAlt:
      "Atendimento estético facial na Clínica Dra. Vera Cordeiro",
    detailImage: imagens.sobreDetalhe,
    detailImageAlt:
      "Ambiente clínico da Clínica de Estética Avançada Dra. Vera Cordeiro",
    metrics: [
      {
        id: "experience",
        value: "9 anos",
        label: "De experiência unindo ciência, saúde e beleza natural",
      },
      {
        id: "units",
        value: "2 unidades",
        label: "Atendimento presencial em Belém e Capanema",
      },
      {
        id: "academic",
        value: "Mestra e Doutoranda",
        label: "Qualificação acadêmica aplicada à Biomedicina Estética",
      },
    ] as AboutMetric[],
    professional: {
      eyebrow: "Responsável pelo Atendimento",
      image: imagens.profissional,
      imageAlt: "Dra. Vera Cordeiro — Biomédica Esteta, Mestra e Doutoranda",
      name: "Dra. Vera Cordeiro",
      credentials: "Biomédica Esteta, Mestra e Doutoranda",
      bio: "Com 9 anos de experiência na área, a Dra. Vera Cordeiro conduz avaliações individuais em Belém e Capanema, unindo ciência, saúde e beleza natural para indicar os procedimentos mais adequados a cada pessoa.",
    },
  },

  events: {
    eyebrow: "Eventos e Novidades",
    title: "Encontros científicos, atualizações e novidades",
    subtitle:
      "Participações da Dra. Vera Cordeiro em encontros científicos, atualizações clínicas e programação da clínica.",
    ctaLabel: "Saber mais no WhatsApp",
    items: [
      {
        id: "jantar-cientifico-rennorte-allur-2026",
        date: "28/11/2026",
        title: "Jantar Científico · Rennorte / Allur",
        subtitle: "Atualização científica e encontro entre profissionais",
        description:
          "Participação da Dra. Vera Cordeiro no Jantar Científico promovido pela Rennorte em parceria com a Allur Medical, reunindo atualização sobre ácido hialurônico, troca clínica e novidades em estética avançada.",
        photos: [
          {
            src: imagens.eventoJantar1,
            alt: "Dra. Vera Cordeiro e colegas durante o Jantar Científico Rennorte / Allur em 28/11/2026",
          },
          {
            src: imagens.eventoJantar2,
            alt: "Dra. Vera Cordeiro em encontro científico da Rennorte e Allur",
          },
          {
            src: imagens.eventoJantar3,
            alt: "Dra. Vera Cordeiro e profissionais convidadas no Jantar Científico 2026",
          },
          {
            src: imagens.eventoJantar4,
            alt: "Apresentação científica sobre ácido hialurônico Finahfil da Allur Medical",
          },
          {
            src: imagens.eventoJantar5,
            alt: "Palestra técnica realizada durante o Jantar Científico Rennorte / Allur",
          },
        ],
      },
    ] as EventItem[],
  },

  faq: {
    title: "Perguntas frequentes",
    subtitle:
      "Esclarecimentos sobre avaliação presencial, cuidados e segurança dos atendimentos.",
    items: [
      {
        id: "faq-avaliacao",
        question: "Como funciona a avaliação presencial?",
        answer:
          "Na consulta inicial conversamos sobre seus objetivos e histórico de saúde, avaliamos a pele ou região corporal e definimos juntas o plano mais adequado.",
      },
      {
        id: "faq-unidades",
        question: "Em quais cidades a Dra. Vera Cordeiro atende?",
        answer:
          "Os atendimentos são realizados em Belém, no Parque Office (Rod. Augusto Montenegro, 43000 - Parque Verde), e em Capanema, na Medicine Imagem.",
      },
      {
        id: "faq-valores",
        question: "Como são informados os valores dos procedimentos?",
        answer:
          "O investimento varia conforme os procedimentos e o número de sessões indicados para cada caso. Todas as orientações são apresentadas após a avaliação.",
      },
      {
        id: "faq-seguranca",
        question: "Os procedimentos seguem critérios de segurança?",
        answer:
          "Sim. Os protocolos utilizam produtos regularizados pela ANVISA, equipamentos revisados e normas rigorosas de biossegurança.",
      },
      {
        id: "faq-resultados",
        question: "Em quanto tempo é possível observar mudanças?",
        answer:
          "O tempo de resposta varia conforme a técnica escolhida e o organismo de cada pessoa. Protocolos de estímulo de colágeno e regeneração agem de forma gradual.",
      },
    ] as FaqItem[],
  },

  booking: {
    eyebrow: "Localização e Contato",
    title: "Agende sua avaliação em Belém ou Capanema",
    subtitle:
      "Escolha sua unidade e fale diretamente pelo WhatsApp da clínica.",
    instagramButtonLabel: "Instagram @esteticadraveracordeiro",
    whatsappDirectLabel: "Agendar pelo WhatsApp",
    formTitle: "Agendar pelo WhatsApp",
    formSubtitle:
      "Escolha o procedimento e a unidade desejada (e, se quiser, informe seu nome) para abrir o WhatsApp com sua mensagem já pronta.",
    submitLabel: "Ir direto para o WhatsApp",
    fieldLabels: {
      name: "Seu nome (opcional)",
      namePlaceholder: "Como prefere ser chamada(o)?",
      phone: "Seu WhatsApp (opcional)",
      phonePlaceholder: "(91) 90000-0000",
      procedure: "Procedimento de interesse",
      procedureGroupFacial: "Procedimentos Faciais",
      procedureGroupBody: "Estética Regenerativa e Corporais",
      unit: "Unidade preferida",
    },
  },

  footer: {
    description:
      "Centro de saúde e beleza com 9 anos de experiência unindo ciência, saúde e beleza natural em Belém e Capanema.",
    navHeading: "Navegação",
    unitsHeading: "Unidades",
    contactHeading: "Contato",
    instagramPrefix: "Instagram",
    whatsappButtonLabel: "Agendar avaliação",
  },
};
