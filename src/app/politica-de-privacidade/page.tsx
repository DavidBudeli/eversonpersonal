import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade da landing page Everson Martins / Everpersonal.",
  alternates: {
    canonical: "/politica-de-privacidade",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0B0B0B] px-4 pb-20 pt-32 text-[#F4EFE7] sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-sm font-semibold text-[#C9A96A] transition hover:text-[#F4EFE7]"
          >
            Voltar para a página inicial
          </Link>
          <h1 className="mt-8 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-5 text-base leading-8 text-zinc-300">
            Esta página explica como a landing page de {siteConfig.fullName} /
            {siteConfig.brand} trata informações fornecidas por visitantes.
          </p>

          <section className="mt-10 space-y-5 text-base leading-8 text-zinc-300">
            <h2 className="text-2xl font-semibold text-white">
              Coleta de informações
            </h2>
            <p>
              O site não coleta dados sensíveis por formulários próprios. Ao clicar
              nos botões de WhatsApp, a conversa passa a ocorrer diretamente na
              plataforma do WhatsApp, conforme as políticas da Meta.
            </p>

            <h2 className="pt-4 text-2xl font-semibold text-white">
              Uso das informações
            </h2>
            <p>
              Informações compartilhadas voluntariamente pelo visitante pelo
              WhatsApp, e-mail ou Instagram podem ser usadas apenas para responder
              solicitações, orientar sobre acompanhamentos e agendar atendimentos.
            </p>

            <h2 className="pt-4 text-2xl font-semibold text-white">
              Cookies e métricas
            </h2>
            <p>
              Esta versão do site não depende de cookies próprios obrigatórios. Se
              ferramentas de analytics forem instaladas futuramente, esta política
              deverá ser atualizada para refletir essa mudança.
            </p>

            <h2 className="pt-4 text-2xl font-semibold text-white">Contato</h2>
            <p>
              Para dúvidas sobre privacidade, entre em contato pelo e-mail{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-[#C9A96A] transition hover:text-white"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <WhatsAppFloatingButton />
    </>
  );
}
