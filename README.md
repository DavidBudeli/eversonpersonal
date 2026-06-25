# Everson Martins / Everpersonal

Landing page premium para Everson Flávio Martins, personal trainer da marca Everpersonal. O projeto usa Next.js App Router, TypeScript, TailwindCSS e GSAP, com foco em SEO técnico, performance mobile e conversão via WhatsApp.

## Requisitos

- Node.js 20.9 ou superior
- npm

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build de produção

```bash
npm run build
```

## Rodar em produção

```bash
npm run start
```

O Next.js usa a variável `PORT` quando ela existir. Em ambiente local, o padrão é `3000`.

## Variáveis de ambiente

Nenhuma variável é obrigatória para o site funcionar.

Variável opcional:

```bash
NEXT_PUBLIC_SITE_URL=https://seudominio.com.br
```

Use essa variável em produção para gerar canonical, sitemap, robots e metadados sociais com o domínio final. Se ela não for definida, o projeto usa `https://eversonpersonal.com.br` como fallback.

## Deploy na Hostinger Node.js

1. Envie o projeto para o servidor ou conecte o repositório GitHub.
2. No painel da Hostinger, crie uma aplicação Node.js apontando para a pasta do projeto.
3. Configure a versão do Node.js como 20.9 ou superior.
4. Configure `NEXT_PUBLIC_SITE_URL` com o domínio final, se disponível.
5. Rode:

```bash
npm install
npm run build
```

6. Configure o comando de inicialização:

```bash
npm run start
```

7. Garanta que a porta informada pela Hostinger esteja disponível via variável `PORT`.

## Estrutura principal

- `src/app`: App Router, metadados, sitemap, robots e páginas.
- `src/components`: componentes reutilizáveis da landing.
- `src/lib/site.ts`: conteúdo central, WhatsApp, SEO e Schema.org.
- `public/assets/brand`: logo, favicon, OG image e kit visual.
- `public/assets/images`: fotos otimizadas do Everson em WebP.
- `public/brand/whatsapp-icon.png`: ícone usado exclusivamente no botão flutuante do WhatsApp.

## Comandos esperados

```bash
npm install
npm run build
npm run start
```
