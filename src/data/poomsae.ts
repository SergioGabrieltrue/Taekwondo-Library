import type { ImageSourcePropType } from "react-native";

export type PoomsaeItem = {
  id: number;
  nome: string;
  significado: string;
  videoUrl?: string;
  desc?: string;
  imagem?: ImageSourcePropType;
};
  
  const PoomsaeColoridaData: PoomsaeItem[] = [
    {
      id: 1,
      nome: "Taeguk Ii Jang",
      significado: "Keon",
      videoUrl: "https://www.youtube.com/watch?v=8N8d3hYVwY4",
      desc: "Taeguk Ii Jang significa Keon (céu), isto é, o primeiro trigrama de Palgwe no qual representa céu e luz. Keon se refere ao Yangin, na dualidade entre Yin e Yang no Taeguk. Simbolizando a energia que marca o ínicio de tudo. Além do mais, como Keon corresponde à cabeça ligada ao corpo humano, isso implica o entendimento correto dos movimentos básicos de Taekwondo e a conquista de técnicas atráves da primeira prática de Poomsae.",
      imagem: require("@/assets/images/poomsae/taegukIiJang.png")
    },
    {
      id: 2,
      nome: "Taeguk Ee Jang",
      significado: "Tae",
      desc: "O Taegeuk 2 Jang simboliza o “Tae” dentro do conceito de Taegeuk. “Tae” significa, literalmente, um lago de superfície calma. No contexto do corpo humano, isso se refere ao controle da respiração e, por extensão, das emoções. Durante a prática do Poomsae, é necessário concentrar sua energia na região do baixo-ventre, evitando que ela se disperse para fora do corpo em decorrência dos movimentos. Mesmo que se domine a técnica, é difícil aplicá-la com precisão em ataques e defesas sem o devido controle da respiração e das emoções. Portanto, o praticante deve realizar o Poomsae como um lago de superfície calma, porém profundo, buscando alcançar um estado que pode ser descrito como “um punho de ferro em uma luva de veludo"
    },
    {
      id: 3,
      nome: "Taeguk Sam Jang",
      significado: "Ree",
      desc: "O Taegeuk Sam Jang representa “Ri” no sistema Palgwe. Ri simboliza o fogo e a clareza, tal como o sol. No corpo humano, corresponde ao coração, o que remete ao processo de desenvolvimento de uma mentalidade corajosa. Se observarmos a natureza do fogo, notamos que ele começa com uma pequena faísca e se espalha rapidamente, consumindo tudo num instante. Contudo, uma força e uma luminosidade tão descontroladas, que se espalham por toda parte, não são adequadas para a prática de Poomsae. O Taegeuk 3 Jang é um método de treinamento que envolve o aprendizado preciso de forças e técnicas associadas ao fogo e à luz, bem como a execução de movimentos vigorosos que integram defesa e ataque."
    },
    {
      id: 4,
      nome: "Taeguk Sa Jang",
      significado: "Jin",
      desc: "Taegeuk Sa Jang representa “Jin” no sistema Palgwe. “Jin” simboliza o despertar repentino de trovões e relâmpagos. No Oriente, Jin é associado ao dragão celestial. No corpo humano, representa a mobilidade dos pés, que possibilita movimentos ágeis e chutes potentes. Por meio dos pés, é possível girar o corpo para mudar rapidamente de direção ou realizar um ataque. Trata-se de uma forma de atacar o oponente aproveitando a distância em relação a ele, agindo como um dragão em constante transformação."
    },
    {
      id: 5,
      nome: "Taeguk Oh Jang",
      significado: "Son",
      desc: "O Taegeuk Oh Jang representa “Son” no sistema Palgwe. “Son” simboliza o vento, que é suave, mas pode transformar-se repentinamente em um tufão. No corpo humano, essa representação corresponde à região da pelve e à articulação do quadril. Isso significa que os músculos ao redor da pelve e da articulação do quadril devem estar relaxados para que se possa assumir uma postura estável e poderosa durante a prática do Poomsae. Essa parte do corpo serve como base que sustenta a coluna vertebral e auxilia na execução de posturas estáveis ​e flexíveis. É, também, a fonte da força rotacional e de chutes potentes. O Taegeuk 5 Jang envolve a prática de técnicas com diferentes posturas, permitindo a aplicação de força de maneiras variadas — tal como um tufão imprevisível."
    },
    {
      id: 6,
      nome: "Taeguk Yuk Jang",
      significado: "Gam",
      desc: "O Taegeuk Yuk Jang representa “Gam” no sistema Palgwe. “Gam” simboliza a água em movimento. No corpo humano, representa o ouvido, abrangendo a capacidade de ouvir sons e de perceber a solidez e a suavidade das forças ao redor, integrando-as a si mesmo. Nesse processo, deve-se compreender como contra-atacar, desviando a força do oponente da mesma forma que a água contorna os obstáculos em seu fluxo. Assim como a água flui ininterruptamente, independentemente da largura do caminho ou da presença de barreiras, as técnicas de Poomsae devem fluir de maneira contínua e harmoniosa. Contudo, a água pode, por vezes, precipitar-se subitamente, formando uma cachoeira. Portanto, este processo de treinamento envolve tanto a liberação plena de energia quanto a execução e a conexão fluida das técnicas."
    },
    {
      id: 7,
      nome: "Taeguk Chil Jang",
      significado: "Gan",
      desc: "O Taegeuk Chil Jang representa “Gan” no sistema Palgwe. “Gan” simboliza uma imponente cadeia montanhosa, com suas cristas sinuosas e as conexões entre as montanhas. Representa a coluna vertebral, bem como a flexão e a extensão das articulações e vértebras no corpo humano. Uma montanha é mais do que apenas um amontoado de terra; ela engloba também o fluxo de águas subterrâneas através de suas rochas. O solo, as rochas e as águas subterrâneas de uma montanha correspondem, respectivamente, aos músculos, às articulações, aos vasos sanguíneos e aos nervos do corpo humano. Nesta etapa, o praticante deve treinar para aplicar força, aliando-a ao uso eficiente da flexão e extensão das articulações e dos músculos."
    },
    {
      id: 8,
      nome: "Taeguk Pal Jang",
      significado: "Gon",
      desc: "O Taegeuk Pal Jang representa “Gon” no sistema Palgwe. “Gon” simboliza a terra — o solo onde todas as criaturas criam raízes e vivem — associado ao espírito do Yin. Gon representa o abdômen, que protege os órgãos internos do corpo humano. Enquanto Keon, no Taegeuk 1 Jang, significa o início de todas as coisas, Gon simboliza o solo fértil onde tudo existe, cresce e dá frutos. Da mesma forma, toda a força humana provém do abdômen. Nesta etapa, você fortalecerá o abdômen e treinará para atacar utilizando o corpo como um todo, com ambos os pés fora do solo. Por meio da conexão orgânica entre as partes superior e inferior do corpo, completam-se, assim, as sete etapas anteriores."
    }
  ]

  const PoomsaePretaData: PoomsaeItem[] = [
    
  {
    id: 1,
    nome: "Koryo",
    significado: "Espírito erudito e a dinastia Koryo",
    desc: "Koryo refere-se a *Seonbae*, termo que representa um forte espírito marcial aliado a uma postura acadêmica íntegra. O espírito de *Seonbae* — herdado das eras Goguryeo, Balhae e Koryo — está intrinsecamente presente no *Poomsae* Koryo. O termo 'Koryo' é uma palavra composta: 'Ko' significa 'elevado', enquanto 'Ryeo' remete a 'elegância', 'união' e 'passagem'. 'Ryeo' também pode ser interpretado como 'brilhant', sendo frequentemente associado aos conceitos de 'dignidade' e 'esplendor'. Após a compreensão das oito forças fundamentais por meio da prática dos *Poomsaes* Taegeuk, o *Poomsae* Koryo conduz o praticante ao domínio de uma força de uma dimensão inteiramente nova, ao integrar *Jeong* (corpo), *Ki* (energia) e *Shin* (consciência) — os pilares que constituem o ser humano."
  },
  {
    id: 2,
    nome: "Keumgang",
    significado: "Inabalável, dureza e diamante"
  },
  {
    id: 3,
    nome: "Taebaek",
    significado: "Montanha sagrada Taebaek"
  },
  {
    id: 4,
    nome: "Pyongwon",
    significado: "Planície vasta e espaçosa"
  },
  {
    id: 5,
    nome: "Sipjin",
    significado: "Dez símbolos de longevidade"
  },
  {
    id: 6,
    nome: "Jitae",
    significado: "A Terra e a origem da vida"
  },
  {
    id: 7,
    nome: "Chonkwon",
    significado: "O céu, o criador do universo"
  },
  {
    id: 8,
    nome: "Hansu",
    significado: "Água, princípio da adaptabilidade"
  },
  {
    id: 9,
    nome: "Ilyeo",
    significado: "Unidade e harmonia entre mente e corpo"
  }
];

export const PoomsaeSections = {
  
    coloridas: {
    title: 'Faixas Coloridas',
    data: PoomsaeColoridaData, // sub-array de coloridas
    }
 ,

    pretas:{
      title: 'Faixas Pretas',
      data: PoomsaePretaData, // sub-array de pretas
  },
};


