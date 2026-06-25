# Kit de logo — Everson Martins Personal Trainer

Este kit foi gerado usando a PRIMEIRA logo aprovada: monograma Everson Martins em dourado/champagne, com linguagem premium, simples e objetiva.

## Arquivos

- `logo-everson-martins-full.png` — logo completa para header, footer e materiais institucionais.
- `logo-everson-martins-wordmark.png` — versão horizontal/wordmark.
- `logo-everson-martins-mark.png` — símbolo isolado para avatar, selo e ícone.
- `favicon.ico` — favicon principal.
- `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `favicon-64x64.png` — favicons PNG.
- `apple-touch-icon.png` — ícone iPhone/iPad.
- `android-chrome-192x192.png`, `android-chrome-512x512.png` — ícones Android/PWA.
- `og-everson-martins.png` — imagem Open Graph para WhatsApp/redes sociais.
- `site.webmanifest` — manifesto PWA.

## Next.js App Router

Coloque os arquivos na pasta `/public`.

No `app/layout.tsx`, use:

```ts
export const metadata = {
  title: 'Everson Martins Personal Trainer',
  description: 'Acompanhamento personalizado para emagrecimento, autoestima e transformação física.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Everson Martins Personal Trainer',
    description: 'Transforme seu corpo e recupere sua autoestima.',
    images: ['/og-everson-martins.png'],
  },
}
```
