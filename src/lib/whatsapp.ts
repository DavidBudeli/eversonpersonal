export const whatsappNumber = "5541998243619";

export function createWhatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  evaluation:
    "Olá, Everson! Vim pelo site e gostaria de fazer minha avaliação para entender qual acompanhamento é ideal para mim.",
  general:
    "Olá, Everson! Vim pelo site e quero entender como funciona seu acompanhamento personalizado.",
  floating:
    "Olá, Everson! Vim pelo site e quero entender qual acompanhamento é ideal para mim.",
  online:
    "Olá, Everson! Vim pelo site e tenho interesse na Consultoria Online. Quero entender se ela é ideal para meu objetivo.",
  assessment:
    "Olá, Everson! Vim pelo site e quero agendar minha Avaliação Física Pro.",
  project90:
    "Olá, Everson! Vim pelo site e tenho interesse no Projeto 90 Dias. Quero entender como funciona e se é indicado para mim.",
  presencial:
    "Olá, Everson! Vim pelo site e tenho interesse no acompanhamento presencial com personal trainer.",
  trimestral:
    "Olá, Everson! Vim pelo site e tenho interesse no Plano Trimestral Personal. Quero entender melhor o acompanhamento.",
  casal:
    "Olá, Everson! Vim pelo site e tenho interesse no Plano Casal Trimestral. Quero saber como funciona.",
};

export const whatsappLinks = {
  evaluation: createWhatsappLink(whatsappMessages.evaluation),
  general: createWhatsappLink(whatsappMessages.general),
  floating: createWhatsappLink(whatsappMessages.floating),
  online: createWhatsappLink(whatsappMessages.online),
  assessment: createWhatsappLink(whatsappMessages.assessment),
  project90: createWhatsappLink(whatsappMessages.project90),
  presencial: createWhatsappLink(whatsappMessages.presencial),
  trimestral: createWhatsappLink(whatsappMessages.trimestral),
  casal: createWhatsappLink(whatsappMessages.casal),
};
