export type Photo = {
  id: string;
  url: string;
  title: string;
  author: string;
  year: string;
  medium: string;
  description: string;
};

const localPath = (n: number) => `/davi%20bruna/${n}.jpg`;

type Entry = {
  n: number;
  title: string;
  description: string;
};

const ENTRIES: Entry[] = [
  {
    n: 1,
    title: "Onde tudo começou (ou recomeçou)",
    description:
      "A primeira foto que nós tiramos juntos. Ainda lembro da gente naquele teatro, foi a primeira vez que vi uma apresentação assim e a companhia não podia ser melhor",
  },
  {
    n: 2,
    title: "O ano novo (e nosso namoro oficial)",
    description:
      "Foi a primeira vez que passamos o ano novo juntos. Eu confesso que no dia achei que seus pais não iam deixar, mas que bom que deixaram kkkkkk, foi onde eu me declarei e decidimos namorar oficialmente, e foi um momento muito especial para mim.",
  },
  {
    n: 3,
    title: "Universal Park (e nosso primeiro 4 é par)",
    description:
      "Foi muito legal ir ao universal park, Fomos com o andré e a luciana e eu lembro de a gente morrendo de rir na barca kkkkkkkkkkk descendo no escorregador gigante, sou grato por todos esses momentos",
  },
  {
    n: 4,
    title: "Primeiro rolê na casa dos amigos",
    description:
      "Foi a primeira vez que fomos em um role dos meus amigos, a gente foi na casa da Laura ficar jogando jogos de tabuleiro e falando besteira, foi muito importante te incluir nas atividades que eu fazia com meus amigos, e foi muito legal",
  },
  {
    n: 5,
    title: "Nosso primeiro mês juntos",
    description:
      "Aqui foi nossa comemoração de 1 mês juntos, no depot, lembro que eu tava muito nervoso de não tá bonito o suficiente e de não ter o melhor presente, foi um momento muito especial pra mim e eu amo cada detalhe daquela noite",
  },
  {
    n: 6,
    title: "Primeiro rolê de pais",
    description:
      "Aqui foi um dos primeiros rolê com nosso filho, o anakin até que se comportou muito bem e ali eu já tava pensando em como eu teria que fazer amizade com ele pra quando morarmos juntos ",
  },
  {
    n: 8,
    title: "Filme do Curry",
    description:
      "Aqui foi quando a gente foi ver o filme de alguém que é mto importante pra mim, mesmo eu comprando o ingresso 4d e a cadeira tremendo mais que tudo, foi um momento muito bom e a gente se divertiu mto",
  },
  {
    n: 9,
    title: "Radar com os amigos",
    description:
      "Aqui estávamos no radar com nossos amigos, eu adoro rolês com você porque sinto que você entende meu jeito meio doidinho e a gente se completa de uma forma incrível, dançamos mto esse dia também",
  },
  {
    n: 10,
    title: "Viagem em SP",
    description:
      "Aqui um registro da nossa viagem em SP, foi muito legal, eu amo viajar com você, não poderia escolher companheira mais especial pra isso",
  },

  {
    n: 11,
    title: "Sana",
    description:
      "Mais uma prova de que você topa todas minhas loucuras, foi muito divertido passar a tarde no sana comprando negocinhos e vendo os artistas, obrigado por me acompanhar e topar tudo isso comigo",
  },
  {
    n: 12,
    title: "Carnaval",
    description:
      "Aqui o primeiro carnaval que curtimos juntos, fomos pro show do alok que foi surpreendentemente muito bom, é sempre íncrivel quando nos divertimos juntos",
  },
  {
    n: 13,
    title: "Passeio no shopping",
    description:
      "Mais um dos nossos passeios no shopping, lembro que entramos na loja só pra ficar cheirando perfume kkkkkkk, compramos a manta do one piece e ainda de brinde me estressei no fim do dia com aquele negócio de adesivo, obrigado por esse dia também",
  },
  {
    n: 14,
    title: "Parceria com meu filho",
    description:
      "Aqui foi um momento especial pra mim, pois por pelo menos 5 minutos, meu filho me amou e viramos parceiros, durou pouco tempo até ele querer morder meu pé, mas pelo menos houve esse momento",
  },
  {
    n: 15,
    title: "Fim de semana com sua família",
    description:
      "Aqui foi o fim de semana com sua família, foi muito legal, eu amo passar tempo com você e sua família, e eu amo ver você se divertindo com eles, foi muito importante pra me sentir um pouco mais incluído na sua família, desde passarmos a madrugada vendo monster ou andando pelo condominio ou ir no spa, foi muito incrível amor",
  },
  {
    n: 16,
    title: "Jantar com sua mãe",
    description:
      "Nesse dia fomos jantar em um aniversário da amiga da sua mãe, além de sempre ser legal jantar com você e ter sido divertido, eu me lembro de ter batido umas trocentas fotos suas e normalmente eu odeio fazer isso, mas por você eu bateria outras trocentas e ainda fiquei babando em cada uma delas kkkkkkkkk, você é a mulher que eu sonho a muito tempo",
  },
  {
    n: 17,
    title: "Primeira vez no Caio",
    description:
      "Aqui foi a primeira vez que curtimos um rolê no caio, Foi muito importante de poder te incluir em coisas que eu gosto de fazer, eu amo que consigo ser um só com você e posso te incluir em qualquer coisa que eu vá fazer, pois tudo com você fica melhor",
  },
  {
    n: 18,
    title: "Filme do Minecraft",
    description:
      "Esse dia foi muito bommmm, lembro de passarmos a semana planejando ir com essas tiaras com o nick e foi mto bom ver um filme de um jogo tão importante pra nós, desde criarmos casinha juntos até eu desenhar uma kuromi só pra tentar te impressionar um pouco e pra te fazer feliz",
  },
  {
    n: 19,
    title: "Sem energia, mas juntos",
    description:
      "Esse foi o dia que faltou energia aqui em casa, então fomos para sua casa, ficamos vendo death note abraçados com o anakin e se divertindo bastante, você é toda energia que eu preciso e me diverti muito nesse dia ",
  },
  {
    n: 20,
    title: "Treininho juntos",
    description:
      "Aqui foi nossa primeira vez treinando juntos ( uma das únicas também), pra você ver que a gente é muito topa tudo um com o outro, estamos sempre nos apoiando em tudo kkkkkkk, lembro de vc roubar mto nesse treino mas pelo menos fizemos juntos kkkk",
  },
  {
    n: 21,
    title: "Você",
    description:
      "Esta foto é muito especial pra mim, foi uma noite especial mas vai além disso, ela define um pouco como te vejo, você é meu bem mais precioso e eu quero cuidar de você pra todo sempre, obrigado por me escolher como companheiro",
  },
];

export const PHOTOS: Photo[] = ENTRIES.map(({ n, title, description }) => ({
  id: String(n).padStart(2, "0"),
  url: localPath(n),
  title,
  author: "nós dois",
  year: "—",
  medium: "arquivo pessoal · Davi & Bruna",
  description,
}));
