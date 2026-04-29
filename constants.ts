export interface Question {
  id: string;
  sentence: string;
  options: string[];
  correctIndex: number;
  translation: string;
  explanation: string;
}

export interface TheoryPoint {
  title: string;
  description: string;
  example: string;
}

export const HAY_THEORY: TheoryPoint[] = [
  {
    title: "Ի՞նչ է HAY-ը:",
    description: "HAY-ը իսպաներենի 'համարժեքն' է անգլերենի 'there is' կամ 'there are' արտահայտությունների: Այն անդեմ բայ է և ցույց է տալիս առկայություն:",
    example: "HAY un libro en la mesa. (Սեղանի վրա գիրք կա:)"
  },
  {
    title: "Երբ օգտագործել:",
    description: "HAY-ը օգտագործվում է անորոշ հոդերի (un, una, unos, unas), թվերի կամ գոյականների հետ, երբ խոսում ենք ընդհանուր առկայության մասին:",
    example: "HAY tres manzanas. (Կա երեք խնձոր:)"
  },
  {
    title: "Համաձայնեցում:",
    description: "Ի տարբերություն անգլերենի, HAY-ը չի փոխվում հոգնակի թվի դեպքում: Այն միշտ մնում է HAY:",
    example: "HAY un gato. / HAY muchos gatos. (Կա մի կատու: / Կան շատ կատուներ:)"
  }
];

export const HAY_QUESTIONS: Question[] = [
  {
    id: "1",
    sentence: "En la cocina _______ mucha comida.",
    options: ["hay", "está", "son"],
    correctIndex: 0,
    translation: "Խոհանոցում շատ ուտելիք կա:",
    explanation: "'Hay'-ը օգտագործվում է առկայություն ցույց տալու համար:"
  },
  {
    id: "2",
    sentence: "¿_______ un cine cerca de aquí?",
    options: ["Está", "Es", "Hay"],
    correctIndex: 2,
    translation: "Այստեղ մոտակայքում կինոթատրոն կա՞:",
    explanation: "Հարցական նախադասություններում առկայությունը հարցնելիս օգտագործում ենք 'Hay':"
  },
  {
    id: "3",
    sentence: "En mi clase _______ 20 estudiantes.",
    options: ["es", "hay", "están"],
    correctIndex: 1,
    translation: "Իմ դասարանում կա 20 ուսանող:",
    explanation: "Թվերի հետ միշտ օգտագործվում է 'Hay':"
  },
  {
    id: "4",
    sentence: "No _______ nada en la nevera.",
    options: ["hay", "está", "estamos"],
    correctIndex: 0,
    translation: "Սառնարանում ոչինչ չկա:",
    explanation: "Ժխտական նախադասություններում 'No hay' նշանակում է 'չկա':"
  },
  {
    id: "5",
    sentence: "En el parque _______ muchos niños jugando.",
    options: ["hay", "son", "está"],
    correctIndex: 0,
    translation: "Այգում շատ երեխաներ կան խաղացող:",
    explanation: "'Hay'-ը չի փոխվում հոգնակի թվի դեպքում:"
  },
  {
    id: "6",
    sentence: "¿Qué _______ en tu mochila?",
    options: ["es", "está", "hay"],
    correctIndex: 2,
    translation: "Ի՞նչ կա քո պայուսակում:",
    explanation: "'¿Qué hay...?' ստանդարտ հարց է առկայության մասին:"
  },
  {
    id: "7",
    sentence: "Hoy _______ mucho tráfico en la ciudad.",
    options: ["es", "hay", "está"],
    correctIndex: 1,
    translation: "Այսօր քաղաքում մեծ երթևեկություն կա:",
    explanation: "Երևույթների առկայության դեպքում օգտագործում ենք 'Hay':"
  },
  {
    id: "8",
    sentence: "En esta calle _______ varios restaurantes.",
    options: ["hay", "están", "son"],
    correctIndex: 0,
    translation: "Այս փողոցում կան մի քանի ռեստորաններ:",
    explanation: "'Hay'-ը օգտագործվում է անորոշ քանակության հետ:"
  },
  {
    id: "9",
    sentence: "En la mesa _______ una llave.",
    options: ["está", "es", "hay"],
    correctIndex: 2,
    translation: "Սեղանին մի բանալի կա:",
    explanation: "Անորոշ հոդի (una) հետ օգտագործում ենք 'Hay':"
  },
  {
    id: "10",
    sentence: "En España _______ muchas playas bonitas.",
    options: ["hay", "son", "están"],
    correctIndex: 0,
    translation: "Իսպանիայում շատ գեղեցիկ լողափեր կան:",
    explanation: "Աշխարհագրական վայրերում առկայություն նշելիս:"
  }
];

export const HAY_BG = "https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?q=80&w=1200&auto=format&fit=crop";
