import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronRight,
  CircleCheck,
  Dumbbell,
  Heart,
  AtSign,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  benefits,
  faqs,
  methodSteps,
  servicePlans,
  siteConfig,
  stats,
  testimonials,
  whatsappLinks,
} from "@/lib/site";

const benefitIcons = [
  TrendingUp,
  Heart,
  Dumbbell,
  Target,
  ShieldCheck,
  Sparkles,
];

function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      data-reveal
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? (
        <p className="mb-4 text-sm font-semibold uppercase text-[#C9A96A]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-current sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-current/70 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryCta({
  href,
  children,
  variant = "gold",
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "dark" | "outline";
}) {
  const styles = {
    gold:
      "bg-[#C9A96A] text-[#111111] shadow-[0_18px_45px_rgba(201,169,106,0.24)] hover:bg-[#F4EFE7]",
    dark: "bg-[#111111] text-[#F4EFE7] hover:bg-[#2B2B2B]",
    outline:
      "border border-white/20 bg-white/[0.07] text-[#F4EFE7] hover:border-[#C9A96A] hover:bg-white/[0.12]",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96A] sm:text-base ${styles[variant]}`}
    >
      {children}
      <ArrowRight aria-hidden="true" size={18} />
    </a>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-svh overflow-hidden bg-[#0B0B0B] pt-20 text-[#F4EFE7] md:min-h-[92svh] md:pt-28"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-full sm:w-[78vw] lg:w-[60vw]">
          <Image
            data-hero-image
            src={siteConfig.assets.hero}
            alt="Everson Martins, personal trainer, convidando para avaliação personalizada."
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[38%_center] brightness-[1.14] contrast-[1.04] md:object-[55%_38%] md:brightness-100 md:contrast-100"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,11,11,0.5)_0%,rgba(11,11,11,0.16)_48%,rgba(11,11,11,0)_100%)] md:bg-[linear-gradient(90deg,rgba(11,11,11,0.82)_0%,rgba(11,11,11,0.34)_46%,rgba(11,11,11,0.06)_100%)] lg:bg-[linear-gradient(90deg,rgba(11,11,11,0.72)_0%,rgba(11,11,11,0.22)_45%,rgba(11,11,11,0)_100%)]" />
        </div>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.96)_0%,rgba(8,8,8,0.76)_48%,rgba(8,8,8,0.34)_100%)] md:bg-[linear-gradient(90deg,rgba(11,11,11,0.98)_0%,rgba(11,11,11,0.82)_42%,rgba(11,11,11,0.06)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.04)_0%,rgba(8,8,8,0.78)_100%)] md:hidden" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_35%,rgba(201,169,106,0.14),rgba(11,11,11,0)_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(11,11,11,0)_0%,#0B0B0B_100%)]" />

      <div className="relative mx-auto flex w-full max-w-7xl items-start px-4 pb-28 pt-8 sm:px-6 md:items-center md:pb-20 md:pt-0 lg:px-8">
        <div className="max-w-3xl">
          <div
            data-hero-logo
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-white/[0.08] px-4 py-2 text-sm font-medium text-[#F4EFE7] backdrop-blur md:mb-7"
          >
            <Image
              src={siteConfig.assets.logoMark}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
              aria-hidden="true"
            />
            <span className="md:hidden">Personal Premium</span>
            <span className="hidden md:inline">
              Personal Trainer Premium | Online e Presencial
            </span>
          </div>

          <h1
            data-hero-reveal
            className="max-w-4xl text-[2.75rem] font-semibold leading-[0.94] text-white sm:text-[3.15rem] md:text-6xl md:leading-[1.02] lg:text-7xl"
          >
            <span className="block">Transforme seu corpo.</span>
            <span className="block text-[#E4C982]">Recupere sua autoestima.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-4 max-w-2xl text-base leading-7 text-zinc-200 md:mt-6 md:text-xl md:leading-8"
          >
            <span className="md:hidden">
              Acompanhamento para mulheres que querem emagrecer, ganhar confiança
              e voltar a se sentir bem no próprio corpo.
            </span>
            <span className="hidden md:inline">
              Acompanhamento personalizado para mulheres que querem emagrecer,
              ganhar confiança e criar uma rotina saudável com orientação
              profissional.
            </span>
          </p>

          <p
            data-hero-reveal
            className="mt-4 flex max-w-2xl items-start gap-3 text-base font-medium text-[#F4EFE7] md:mt-5"
          >
            <BadgeCheck
              className="mt-0.5 shrink-0 text-[#C9A96A]"
              aria-hidden="true"
              size={22}
            />
            <span className="md:hidden">+10 anos de experiência</span>
            <span className="hidden md:inline">
              +10 anos de experiência em transformação física e qualidade de vida
            </span>
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
            <span data-hero-actions>
              <PrimaryCta href={whatsappLinks.evaluation}>
                Quero minha avaliação
              </PrimaryCta>
            </span>
            <span data-hero-actions>
              <PrimaryCta href={whatsappLinks.general} variant="outline">
                Falar com Everson
              </PrimaryCta>
            </span>
          </div>

          <div className="mt-10 hidden max-w-2xl grid-cols-1 gap-3 md:grid sm:grid-cols-3">
            {stats.map((item) => (
              <div
                key={item.label}
                data-hero-stat
                className="rounded-lg border border-white/[0.12] bg-white/[0.08] p-4 backdrop-blur"
              >
                <p className="text-2xl font-semibold text-[#F4EFE7]">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-zinc-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const highlights = [
    "Formado em Educação Física",
    "Mais de 10 anos de experiência",
    "Atendimento presencial e online",
    "Foco em emagrecimento feminino",
    "Acompanhamento individualizado",
    "Resultados com responsabilidade",
  ];

  return (
    <section id="sobre" className="bg-[#0B0B0B] py-20 text-[#F4EFE7] sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <SectionIntro
            eyebrow="Sobre"
            title="Everson Flávio Martins"
            description="Mais de 10 anos ajudando pessoas a conquistarem saúde, disciplina e autoestima através do exercício físico."
          />
          <p data-reveal className="mt-7 max-w-3xl text-base leading-8 text-zinc-300">
            Everson é profissional de Educação Física e atua há mais de 10 anos
            no mercado fitness. Seu trabalho é focado em acompanhamento
            personalizado, respeitando a individualidade de cada aluna e criando
            estratégias realistas para alcançar resultados com segurança,
            constância e confiança.
          </p>
        </div>

        <div className="space-y-5">
          <div
            data-reveal="right"
            data-image-reveal
            className="relative min-h-[390px] overflow-hidden rounded-lg border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:min-h-[460px]"
          >
            <Image
              src={siteConfig.assets.profile}
              alt="Everson Martins, personal trainer especializado em emagrecimento feminino e acompanhamento personalizado."
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover object-[58%_center]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0)_48%,rgba(11,11,11,0.72)_100%)]" />
          </div>

          <div data-card-group className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                data-card
                className="flex min-h-24 items-start gap-3 rounded-lg border border-white/10 bg-white/[0.055] p-5"
              >
                <CircleCheck
                  className="mt-0.5 shrink-0 text-[#C9A96A]"
                  aria-hidden="true"
                  size={21}
                />
                <p className="text-sm font-medium leading-6 text-zinc-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Values() {
  const values = [
    {
      title: "Cuidado",
      description:
        "Um atendimento próximo, atento à sua realidade e às suas necessidades individuais.",
    },
    {
      title: "Constância",
      description:
        "Planos pensados para criar evolução real, com acompanhamento e ajustes durante o processo.",
    },
    {
      title: "Confiança",
      description:
        "Uma relação profissional construída com responsabilidade, clareza e compromisso com seu resultado.",
    },
  ];

  return (
    <section id="valores" className="bg-[#111111] py-20 text-[#F4EFE7] sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <SectionIntro
            eyebrow="VALORES E CONFIANÇA"
            title="Responsabilidade, compromisso e cuidado em cada atendimento."
            description="Além da experiência na Educação Física, Everson carrega valores que refletem diretamente na forma como atende cada aluna: presença, respeito pelo processo e compromisso com uma evolução saudável."
          />
          <div data-card-group data-stagger className="mt-8 grid gap-3 sm:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                data-card
                className="rounded-lg border border-white/10 bg-white/[0.055] p-5"
              >
                <p className="text-lg font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="valores-familia"
          data-reveal="right"
          data-image-reveal
          className="relative mx-auto aspect-[4/5] w-full max-w-[520px] scroll-mt-24 overflow-hidden rounded-lg border border-white/10 bg-neutral-900 shadow-[0_28px_90px_rgba(0,0,0,0.32)] lg:justify-self-end"
        >
          <Image
            src={siteConfig.assets.familyTrust}
            alt="Everson Martins com sua família, representando confiança, responsabilidade e valores familiares."
            fill
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-[#F4EFE7] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          align="center"
          eyebrow="Benefícios"
          title="Muito além do treino. Um plano para sua transformação."
          description="O acompanhamento combina estratégia, técnica e constância para que a evolução faça sentido na sua rotina."
        />

        <div
          data-card-group
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefitIcons[index] ?? Sparkles;

            return (
              <article
                key={benefit.title}
                data-card
                className="rounded-lg border border-[#171717]/10 bg-white p-6 shadow-[0_18px_60px_rgba(23,23,23,0.08)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-[#E4C982]">
                  <Icon aria-hidden="true" size={23} />
                </div>
                <h3 className="text-xl font-semibold text-[#171717]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-[#4B4B4B]">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="planos" className="bg-[#111111] py-20 text-[#F4EFE7] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          align="center"
          eyebrow="Acompanhamentos"
          title="Escolha o acompanhamento ideal para sua transformação"
          description="Cada mulher tem uma rotina, um objetivo e uma história. Por isso, o primeiro passo é entender seu momento atual e indicar o melhor caminho."
        />

        <div
          data-card-group
          className="mt-12 grid gap-5 lg:grid-cols-3"
        >
          {servicePlans.map((plan) => (
            <article
              key={plan.title}
              data-card
              className={`relative flex min-h-full flex-col rounded-lg border p-6 ${
                plan.featured
                  ? "border-[#C9A96A] bg-[#191713] shadow-[0_24px_80px_rgba(201,169,106,0.14)]"
                  : "border-white/10 bg-white/[0.055]"
              }`}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.featured || plan.premium
                      ? "bg-[#C9A96A] text-[#111111]"
                      : "bg-white/10 text-[#E8E0D1]"
                  }`}
                >
                  {plan.eyebrow}
                </span>
                {plan.featured ? (
                  <Sparkles aria-hidden="true" size={20} className="text-[#C9A96A]" />
                ) : null}
              </div>

              <h3 className="text-2xl font-semibold text-white">{plan.title}</h3>
              <p className="mt-4 text-base leading-7 text-zinc-300">
                {plan.description}
              </p>

              {plan.title === "Personal Trainer Presencial" ? (
                <div className="relative mt-6 min-h-56 overflow-hidden rounded-lg border border-white/10">
                  <Image
                    src={siteConfig.assets.presencial}
                    alt="Everson Martins realizando exercício na cadeira extensora durante treino personalizado."
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0)_42%,rgba(17,17,17,0.58)_100%)]" />
                </div>
              ) : null}

              <ul className="mt-6 space-y-3">
                {plan.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm leading-6 text-zinc-200"
                  >
                    <Check
                      aria-hidden="true"
                      size={18}
                      className="mt-0.5 shrink-0 text-[#C9A96A]"
                    />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <PrimaryCta href={plan.href} variant={plan.featured ? "gold" : "outline"}>
                  {plan.cta}
                </PrimaryCta>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="bg-[#F8F5EF] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <SectionIntro
            eyebrow="Método"
            title="Cada corpo é único. Seu plano também precisa ser."
            description="O método do Everson começa entendendo sua realidade: rotina, nível atual, objetivo, limitações e histórico. A partir disso, é criado um plano personalizado para que você evolua com segurança, constância e clareza."
          />
          <div data-reveal="left" className="mt-8">
            <PrimaryCta href={whatsappLinks.evaluation} variant="dark">
              Quero minha avaliação
            </PrimaryCta>
          </div>
          <div
            data-reveal="left"
            data-image-reveal
            className="relative mt-10 min-h-[420px] overflow-hidden rounded-lg border border-[#171717]/10 shadow-[0_20px_70px_rgba(23,23,23,0.12)]"
          >
            <Image
              data-parallax-image
              src={siteConfig.assets.technique}
              alt="Everson Martins demonstrando técnica em exercício de musculação no cabo."
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[52%_center]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,245,239,0)_38%,rgba(23,23,23,0.48)_100%)]" />
          </div>
        </div>

        <ol data-card-group className="grid gap-4 sm:grid-cols-2">
          {methodSteps.map((step, index) => (
            <li
              key={step}
              data-card
              className="rounded-lg border border-[#171717]/10 bg-white p-5 shadow-[0_16px_50px_rgba(23,23,23,0.07)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-sm font-semibold text-[#E4C982]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-5 text-lg font-semibold text-[#171717]">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Results() {
  const placeholders = [
    {
      title: "Antes e depois",
      description: "Espaço reservado para evoluções visuais autorizadas.",
      icon: CalendarCheck,
    },
    {
      title: "Feedbacks reais",
      description: "Área preparada para prints e mensagens de alunas.",
      icon: MessageCircle,
    },
    {
      title: "Resultados acompanhados",
      description: "Registro de saúde, constância e autoestima no processo.",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="resultados" className="bg-[#0B0B0B] py-20 text-[#F4EFE7] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          align="center"
          eyebrow="Resultados"
          title="Resultados que representam mais do que estética"
          description="Cada evolução representa mais confiança, saúde e autoestima. A seção já está preparada para receber fotos, feedbacks e transformações reais."
        />

        <div
          data-card-group
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {placeholders.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                data-card
                className="flex min-h-72 flex-col justify-between rounded-lg border border-white/10 bg-[#171717] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C9A96A] text-[#111111]">
                  <Icon aria-hidden="true" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-[#F4EFE7] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          align="center"
          eyebrow="Depoimentos"
          title="Quem começa com acompanhamento entende a diferença"
          description="Relatos provisórios para representar o tipo de transformação esperada até a publicação de depoimentos reais autorizados."
        />

        <div
          data-card-group
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.quote}
              data-card
              className="rounded-lg border border-[#171717]/10 bg-white p-6 shadow-[0_16px_50px_rgba(23,23,23,0.07)]"
            >
              <Quote aria-hidden="true" size={30} className="text-[#C9A96A]" />
              <blockquote className="mt-6 text-lg leading-8 text-[#2A2A2A]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-[#171717]">
                {testimonial.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="duvidas" className="bg-[#111111] py-20 text-[#F4EFE7] sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <SectionIntro
          eyebrow="FAQ"
          title="Dúvidas frequentes"
          description="O melhor plano é definido depois de entender sua rotina, objetivo e ponto de partida."
        />

        <div data-card-group className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              data-card
              className="group rounded-lg border border-white/10 bg-white/[0.055] p-5 open:border-[#C9A96A]/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-white">
                {faq.question}
                <ChevronRight
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-[#C9A96A] transition group-open:rotate-90"
                />
              </summary>
              <p className="mt-4 text-base leading-7 text-zinc-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-[#171717] px-4 py-16 text-[#F4EFE7] sm:px-6 sm:py-20 lg:px-8">
      <div
        data-reveal="scale"
        className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-[#C9A96A]">
            Próximo passo
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Sua transformação começa com uma decisão.
          </h2>
          <p className="mt-4 text-base leading-8 text-zinc-300 sm:text-lg">
            Você não precisa esperar o momento perfeito. Comece agora com um
            plano claro, acompanhamento profissional e direção.
          </p>
        </div>
        <div className="shrink-0">
          <PrimaryCta href={whatsappLinks.general}>
            Falar com Everson
          </PrimaryCta>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Planos", href: "#planos" },
    { label: "Resultados", href: "#resultados" },
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
  ];

  return (
    <footer className="bg-[#0B0B0B] py-12 text-[#F4EFE7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr_0.85fr] lg:px-8">
        <div>
          <Image
            src={siteConfig.assets.logoFull}
            alt="Everson Martins Personal Trainer"
            width={230}
            height={107}
            className="h-auto w-52 object-contain"
          />
          <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400">
            {siteConfig.fullName}. {siteConfig.brand}. Personal Trainer com
            acompanhamento online e presencial para emagrecimento, autoestima e
            qualidade de vida.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Contato</h2>
          <ul className="mt-5 space-y-3 text-sm text-zinc-300">
            <li className="flex items-center gap-3">
              <AtSign aria-hidden="true" size={18} className="text-[#C9A96A]" />
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
                {siteConfig.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone aria-hidden="true" size={18} className="text-[#C9A96A]" />
              <a href={whatsappLinks.general} target="_blank" rel="noopener noreferrer">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" size={18} className="text-[#C9A96A]" />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin aria-hidden="true" size={18} className="text-[#C9A96A]" />
              Curitiba e atendimento online
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Links úteis</h2>
          <ul className="mt-5 space-y-3 text-sm text-zinc-300">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-[#C9A96A]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-6 text-sm text-zinc-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Everson Martins / Everpersonal. Todos os direitos reservados.</p>
        <p>
          Desenvolvido por{" "}
          <a
            href={siteConfig.developer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#C9A96A] transition hover:text-[#F4EFE7]"
          >
            {siteConfig.developer.name}
          </a>
        </p>
      </div>
    </footer>
  );
}

export function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <Values />
      <Benefits />
      <Plans />
      <Method />
      <Results />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
