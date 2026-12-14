export const WHATSAPP_NUMBER = "5547991700342";

export const mapsUrl =
  "https://www.google.com/maps/place/Villa+Park+Padel/@-27.2129163,-49.6404982,17z/data=!3m1!4b1!4m6!3m5!1s0x94dfb9af673e5a07:0x96774e1b2a0ddfe9!8m2!3d-27.2129163!4d-49.6404982!16s%2Fg%2F11c1ww1cry?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";

export const instagramUrl = "https://www.instagram.com/villaparkpadel/";

export const whatsappMessages = {
  reservation:
    "Olá! Vim pelo site da Villa Park e gostaria de reservar uma quadra. Quais horários estão disponíveis?",
  availability:
    "Olá! Vim pelo site da Villa Park e gostaria de consultar os horários disponíveis para jogar padel.",
  learn:
    "Olá! Vim pelo site da Villa Park e tenho interesse em aprender padel. Gostaria de saber como funcionam as aulas.",
  beginnerLessons:
    "Olá! Vim pelo site da Villa Park e gostaria de saber como funcionam as aulas para iniciantes.",
  teachers:
    "Olá! Vim pelo site da Villa Park e gostaria de informações sobre as aulas com os professores Kaled e Augusto.",
  tournaments:
    "Olá! Vim pelo site da Villa Park e gostaria de saber sobre os próximos torneios de padel.",
  community:
    "Olá! Vim pelo site da Villa Park e gostaria de participar da comunidade de jogadores de padel.",
  general: "Olá! Vim pelo site da Villa Park e gostaria de algumas informações sobre o clube.",
} as const;

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactMessage(name: string, interest: string, additionalMessage: string) {
  const lines = [
    "Olá! Vim pelo site da Villa Park.",
    `Meu nome é ${name.trim()}.`,
    `Tenho interesse em: ${interest}.`,
  ];
  const extra = additionalMessage.trim();
  if (extra) lines.push(extra);
  return lines.join("\n");
}

export const activityItems = [
  {
    title: "Aulas de padel",
    description: "Nunca jogou? Comece com orientação e aprenda os fundamentos do esporte.",
    action: "Conhecer as aulas",
    message: whatsappMessages.beginnerLessons,
    image: "/images/aulas.jpg",
    alt: "Raquete e bolas de padel durante um treino",
  },
  {
    title: "Nossos professores",
    description: "Conheça os professores Kaled e Augusto e descubra como evoluir dentro da quadra.",
    action: "Falar sobre as aulas",
    message: whatsappMessages.teachers,
    image: "/images/professores.jpg",
    alt: "Pessoa segurando uma raquete de padel sem identificação do rosto",
  },
  {
    title: "Torneios",
    description:
      "Entre no clima das competições, reúna sua dupla e acompanhe os próximos torneios da Villa.",
    action: "Consultar torneios",
    message: whatsappMessages.tournaments,
    image: "/images/torneios.jpg",
    alt: "Rede e movimento de jogadores durante uma partida de padel",
  },
  {
    title: "Comunidade Villa Park",
    description:
      "Conheça outros jogadores, encontre companhia para jogar e faça parte da nossa comunidade.",
    action: "Participar da comunidade",
    message: whatsappMessages.community,
    image: "/images/comunidade.jpg",
    alt: "Grupo de jogadores de padel fotografado de costas",
  },
] as const;

export const contactInterests = [
  "Reservar uma quadra",
  "Começar a jogar padel",
  "Informações sobre aulas",
  "Participar de torneios",
  "Participar da comunidade",
  "Outras informações",
] as const;
