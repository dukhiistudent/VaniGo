/** ElevenLabs voice ids. Minor characters borrow a voice that suits them. */
const main = {
  narrator: "Tjm71aOgsbTK9LM4TiSa",
  teacher: "Nnxlhkwt7L1cYF8crHSV",
  rama: "jwSK1od8qQ3xXXgaU8zX",
  sita: "ezeAwLRjAfnEJDChFnOB",
  lakshmana: "x2w9B6GFdR5k51Idhrjs",
  hanuman: "QO77Jm7ZRjzxGeGXwFuo",
  ravana: "bsa5s2NZfQkB1xRlnBZA",
  dasharatha: "PboFIQ6kckfADmG3UQYF",
  kaikeyi: "V7Gczqa3iU3tWf515K5O",
  bharata: "yvR7ayjEGD9nGjwmRuDb",
  guru: "sZk20flPPGUa0sDxsZ8t",
  shabari: "wSMP2ehaozb5I36yi8vg",
  jatayu: "xZp4zaaBzoWhWxxrcAij",
  sugriva: "KJoVndFL5L6d6P19lOUk",
  manthara: "AYVi6Nqm6tERIdzX91I0",
  guha: "CZHNEah805fx4YifCGzr",
};

export const voices: Record<string, string> = {
  ...main,
  valmiki: main.narrator,
  marica: main.ravana,
  janaka: main.guru,
  muni: main.guru,
  sushena: main.jatayu,
  jambavan: main.jatayu,
  angada: main.sugriva,
  vibhishana: main.bharata,
  surasa: main.manthara,
  squirrel: main.sugriva,
};
