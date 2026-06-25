import {
  whatsappLinks,
  whatsappNumber,
} from "./whatsapp";

export { whatsappLinks, whatsappNumber };

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://eversonpersonal.com.br"
).replace(/\/$/, "");

export const siteConfig = {
  name: "Everson Martins",
  fullName: "Everson Flávio Martins",
  brand: "Everpersonal",
  role: "Personal Trainer",
  url: siteUrl,
  email: "eversonflavio59@gmail.com",
  phoneDisplay: "(41) 99824-3619",
  instagramHandle: "@everpersonal",
  instagramUrl: "https://www.instagram.com/everpersonal",
  developer: {
    name: "HyperAG",
    url: "https://hyperag.com.br/pt-BR",
  },
  assets: {
    logoFull: "/assets/brand/logo-everson-martins-full-transparent.png",
    logoWordmark: "/assets/brand/logo-everson-martins-wordmark-transparent.png",
    logoMark: "/assets/brand/logo-everson-martins-mark-transparent.png",
    hero: "/assets/images/everson-martins-personal-trainer-cta.webp",
    profile: "/assets/images/everson-martins-personal-trainer-perfil.webp",
    technique: "/assets/images/everson-martins-treino-cabo.webp",
    presencial: "/assets/images/everson-martins-cadeira-extensora.webp",
    familyValues: "/assets/images/everson-martins-familia-valores.webp",
    familyTrust: "/assets/images/everson-martins-familia-confianca.webp",
    whatsappIcon: "/brand/whatsapp-icon.png",
    og: "/og-everson-martins.png",
  },
  seo: {
    title: "Everson Martins | Personal Trainer para Emagrecimento Feminino",
    description:
      "Acompanhamento online e presencial com Everson Martins. Treinos personalizados para mulheres que desejam emagrecer, recuperar autoestima e criar hábitos saudáveis.",
    keywords: [
      "personal trainer Curitiba",
      "personal trainer feminino",
      "personal trainer para mulheres",
      "emagrecimento feminino",
      "consultoria fitness online",
      "consultoria online personal trainer",
      "treino personalizado feminino",
      "autoestima feminina",
      "projeto 90 dias emagrecimento",
      "personal trainer presencial",
      "avaliação física Curitiba",
    ],
  },
};

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Planos", href: "#planos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const stats = [
  { value: "+10", label: "anos de experiência" },
  { value: "Online", label: "e presencial" },
  { value: "Feminino", label: "foco em emagrecimento" },
];

export const benefits = [
  {
    title: "Emagrecimento com estratégia",
    description: "Plano ajustado à sua rotina, ao seu nível atual e ao seu objetivo.",
  },
  {
    title: "Mais autoestima",
    description: "Acompanhamento para você voltar a se sentir bem no próprio corpo.",
  },
  {
    title: "Treinos personalizados",
    description: "Nada de treino genérico. Cada plano respeita sua individualidade.",
  },
  {
    title: "Mais constância",
    description: "Direcionamento para manter o foco mesmo com uma rotina corrida.",
  },
  {
    title: "Acompanhamento profissional",
    description: "Suporte técnico para treinar com segurança, clareza e evolução.",
  },
  {
    title: "Hábitos sustentáveis",
    description: "Mudanças reais para manter resultado no longo prazo.",
  },
];

export const servicePlans = [
  {
    title: "Consultoria Online",
    eyebrow: "Online",
    description:
      "Ideal para mulheres que querem treinar com estratégia mesmo à distância.",
    benefits: [
      "Treino personalizado no aplicativo",
      "Avaliação física",
      "Acompanhamento profissional",
      "Ajustes conforme evolução",
    ],
    cta: "Quero a consultoria online",
    href: whatsappLinks.online,
  },
  {
    title: "Avaliação Física Pro",
    eyebrow: "Diagnóstico",
    description:
      "Ideal para quem quer entender seu ponto de partida antes de iniciar um plano.",
    benefits: [
      "Avaliação completa",
      "Diagnóstico físico",
      "Direcionamento profissional",
      "Planejamento inicial",
    ],
    cta: "Quero minha avaliação",
    href: whatsappLinks.assessment,
  },
  {
    title: "Projeto 90 Dias",
    eyebrow: "Mais procurado",
    featured: true,
    description:
      "Um programa de transformação para mulheres que desejam emagrecer, criar constância e recuperar a autoestima com acompanhamento profissional.",
    benefits: [
      "Planejamento completo",
      "Treinos personalizados",
      "Acompanhamento contínuo",
      "Metas claras",
      "Evolução acompanhada",
    ],
    cta: "Quero entrar no Projeto 90 Dias",
    href: whatsappLinks.project90,
  },
  {
    title: "Personal Trainer Presencial",
    eyebrow: "Presencial",
    description:
      "Ideal para quem deseja acompanhamento individual durante os treinos presenciais.",
    benefits: [
      "Correção técnica",
      "Treino individualizado",
      "Acompanhamento próximo",
      "Segurança na execução",
    ],
    cta: "Quero treinar presencial",
    href: whatsappLinks.presencial,
  },
  {
    title: "Plano Trimestral Personal Trainer",
    eyebrow: "Premium",
    premium: true,
    description:
      "Acompanhamento presencial estruturado para quem deseja evolução contínua, planejamento e consistência.",
    benefits: [
      "Planejamento trimestral",
      "Acompanhamento presencial",
      "Avaliações físicas",
      "Suporte personalizado",
    ],
    cta: "Quero o acompanhamento premium",
    href: whatsappLinks.trimestral,
  },
  {
    title: "Plano Casal Trimestral",
    eyebrow: "Casal",
    description:
      "Consultoria para casal com treinos individualizados e acompanhamento conjunto.",
    benefits: [
      "Avaliação física",
      "Treinos individualizados",
      "Acompanhamento para duas pessoas",
      "Estratégia adaptada para cada objetivo",
    ],
    cta: "Quero treinar em casal",
    href: whatsappLinks.casal,
  },
];

export const methodSteps = [
  "Avaliação inicial",
  "Definição de objetivo",
  "Planejamento personalizado",
  "Execução com acompanhamento",
  "Ajustes conforme evolução",
  "Resultado sustentável",
];

export const testimonials = [
  {
    quote:
      "Com o acompanhamento do Everson consegui ter constância e finalmente ver resultado.",
    name: "Aluna Everpersonal",
  },
  {
    quote:
      "Me senti mais confiante, mais disposta e com um plano que fazia sentido para minha rotina.",
    name: "Aluna Everpersonal",
  },
  {
    quote:
      "Foi diferente de tudo que eu já tinha tentado. O acompanhamento fez toda diferença.",
    name: "Aluna Everpersonal",
  },
];

export const faqs = [
  {
    question: "A consultoria online funciona para iniciantes?",
    answer: "Sim. O plano é adaptado ao seu nível atual e à sua rotina.",
  },
  {
    question: "Preciso treinar em academia?",
    answer:
      "Depende do plano. O treino pode ser ajustado conforme sua estrutura disponível.",
  },
  {
    question: "O Projeto 90 Dias é para quem?",
    answer:
      "Para mulheres que desejam emagrecer, criar constância e ter acompanhamento profissional durante o processo.",
  },
  {
    question: "Como faço para começar?",
    answer:
      "Basta clicar em “Quero minha avaliação” e falar diretamente com Everson sobre seu objetivo.",
  },
  {
    question: "Os treinos são personalizados?",
    answer:
      "Sim. Cada plano é montado considerando objetivo, rotina, nível físico e individualidade.",
  },
];

export function getStructuredData() {
  const personId = `${siteConfig.url}/#person`;
  const businessId = `${siteConfig.url}/#localbusiness`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.fullName,
        alternateName: siteConfig.brand,
        jobTitle: siteConfig.role,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.assets.og}`,
        email: siteConfig.email,
        telephone: `+${whatsappNumber}`,
        sameAs: [siteConfig.instagramUrl],
        knowsAbout: [
          "Personal trainer",
          "Emagrecimento feminino",
          "Consultoria fitness online",
          "Treino personalizado",
          "Avaliação física",
        ],
        worksFor: {
          "@id": businessId,
        },
      },
      {
        "@type": ["LocalBusiness", "SportsActivityLocation"],
        "@id": businessId,
        name: "Everson Martins / Everpersonal",
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.assets.og}`,
        logo: `${siteConfig.url}${siteConfig.assets.logoFull}`,
        description: siteConfig.seo.description,
        telephone: `+${whatsappNumber}`,
        email: siteConfig.email,
        priceRange: "Sob consulta",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Curitiba",
          addressRegion: "PR",
          addressCountry: "BR",
        },
        areaServed: [
          {
            "@type": "City",
            name: "Curitiba",
          },
          {
            "@type": "Country",
            name: "Brasil",
          },
        ],
        founder: {
          "@id": personId,
        },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service`,
        name: "Acompanhamento fitness feminino",
        serviceType:
          "Personal trainer online e presencial para emagrecimento feminino",
        provider: {
          "@id": personId,
        },
        areaServed: "Curitiba e atendimento online no Brasil",
        audience: {
          "@type": "Audience",
          audienceType: "Mulheres que desejam emagrecer com acompanhamento personalizado",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "BRL",
            description: "Valores informados sob consulta pelo WhatsApp.",
          },
        },
      },
    ],
  };
}
