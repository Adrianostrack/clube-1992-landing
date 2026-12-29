// Conteúdo da página /day-use. Fonte: "Day use Clube 1992: roteiro para a página do site"
// (Adriano Strack, 28/12/2026). Os preços por pessoa ficam em diariaPiscina, no club.ts.

export const REEL_ID = "Dgkei8btLKV";
export const MAPA_DAY_USE = "https://maps.app.goo.gl/Qf6kPkXv9PdZFaGq5";

// Trechos prontos para encaixar no meio de uma frase
export const dayUse = {
  dias: "de quarta a domingo",
  horario: "das 10h às 20h",
  limpeza: "entre 12h e 13h30",
  temporada: "de 21/11/2026 a 30/03/2027",
  secretaria: "De segunda a sexta, das 6h às 22h. Sábado e domingo, das 9h às 20h.",
};

export const semana = [
  { dia: "Seg", nome: "Segunda", aberto: false },
  { dia: "Ter", nome: "Terça", aberto: false },
  { dia: "Qua", nome: "Quarta", aberto: true },
  { dia: "Qui", nome: "Quinta", aberto: true },
  { dia: "Sex", nome: "Sexta", aberto: true },
  { dia: "Sáb", nome: "Sábado", aberto: true },
  { dia: "Dom", nome: "Domingo", aberto: true },
];

// Dia de hoje em Carazinho, no formato AAAA-MM-DD
export const hojeEmBrasilia = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

// Cada data some da página sozinha depois do dia em "ate" (AAAA-MM-DD, horário de Brasília)
export const FIM_REVEILLON = "2027-01-01";
export const datasEspeciais = [
  {
    ate: "2026-12-24",
    data: "24/12",
    dia: "Quinta, véspera de Natal",
    resumo: "Fechado",
    texto: "Piscina e quadras fechadas o dia todo. Academia e secretaria abrem das 9h às 12h.",
  },
  {
    ate: "2026-12-25",
    data: "25/12",
    dia: "Sexta, Natal",
    resumo: "Fechado",
    texto: "Clube fechado para visitantes.",
  },
  {
    ate: FIM_REVEILLON,
    data: "31/12 e 01/01",
    dia: "Quinta e sexta",
    resumo: "Aberto das 10h às 19h",
    texto: "Piscina das 10h às 12h e das 13h30 às 19h. Academia das 10h às 15h.",
  },
];

export const observacoes = [
  { titulo: "Sem hora marcada", texto: "Não precisa marcar horário, e não tem limite de pessoas por dia." },
  {
    titulo: "Pagamento",
    texto:
      "Na secretaria, na chegada, ou por Pix antes da visita. Se pagar antes, a secretaria passa a chave pelo WhatsApp. Em qualquer caso, a pulseira é retirada na secretaria.",
  },
  { titulo: "Quadras", texto: "R$ 12 por pessoa por hora, pagas à parte. Não estão incluídas no day use." },
  {
    titulo: "Sócios e convidados",
    texto: "Sócio do clube usa o day use pelo próprio plano. Convidado de sócio paga o day use normal.",
  },
  {
    titulo: "Cabanas",
    texto:
      "O day use não vale para cabana. Quem reserva cabana já tem piscina, academia e quadras inclusas na diária.",
  },
];

export const quiosque = {
  precos: [
    { quem: "Não sócio", quando: "Em qualquer dia", valor: "R$ 50" },
    { quem: "Sócio", quando: "De segunda a sexta", valor: "Sem custo" },
    { quem: "Sócio", quando: "Sábado e domingo", valor: "R$ 30" },
  ],
  reserva: [
    "Chame no WhatsApp (54) 98448-7198. Informe seu nome, a data e o número de pessoas.",
    "Pague o valor cheio do quiosque por Pix, na chave que o atendente informar.",
    "Envie o comprovante no mesmo WhatsApp.",
  ],
};

export const regras = [
  {
    grupo: "Pode trazer",
    itens: [
      { titulo: "Comida", texto: "Pode trazer de fora." },
      { titulo: "Bebida", texto: "Pode trazer 1 cooler por família. Quem vem sozinho não entra com bebida." },
    ],
  },
  {
    grupo: "Não pode",
    itens: [
      { titulo: "Vidro", texto: "Garrafa, copo ou taça de vidro não entram na área do clube." },
      { titulo: "Caixa de som", texto: "Não pode." },
      { titulo: "Animais de estimação", texto: "Não entram no day use." },
      { titulo: "Roupa comum na piscina", texto: "Use roupa de banho adequada. Roupa comum não entra." },
    ],
  },
  {
    grupo: "Saiba antes de vir",
    itens: [
      { titulo: "Ducha", texto: "É obrigatória antes de entrar na piscina." },
      {
        titulo: "Menores de idade",
        texto: "Pagam o day use normalmente. Quem tem menos de 18 anos não entra sem um responsável junto.",
      },
      {
        titulo: "Estacionamento",
        texto: "Não tem para day use. O estacionamento interno é só para quem está hospedado nas cabanas.",
      },
      { titulo: "Vestiário", texto: "O clube não tem." },
      { titulo: "Cantina", texto: "Fica na parte de trás do clube e vende lanches e bebidas a preço acessível." },
    ],
  },
];
