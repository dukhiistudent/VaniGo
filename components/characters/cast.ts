export type Mood = "idle" | "talk" | "happy" | "sad";

type Look = {
  name: string;
  kind: "man" | "woman" | "monkey" | "bird" | "squirrel";
  skin: string;
  shade: string;
  cloth: string;
  trim: string;
  hair: string;
  sash?: string;
  head?: "crown" | "tallcrown" | "topknot" | "turban" | "none" | "veil";
  beard?: "long" | "short";
  moustache?: boolean;
  mark?: "tilak" | "bindi" | "lines";
  prop?: "bow" | "mace" | "staff" | "sandals" | "basket" | "oar" | "sword" | "palm" | "lotus" | "pot";
  heads?: boolean;
  stern?: boolean;
  old?: boolean;
  horns?: boolean;
};

const GOLD = "#ffb81c";

export const cast: Record<string, Look> = {
  rama: { name: "Rama", kind: "man", skin: "#5b9bd8", shade: "#4482c0", cloth: "#ffb81c", trim: "#d93a2b", sash: "#d93a2b", hair: "#241f3d", head: "crown", mark: "tilak", prop: "bow" },
  sita: { name: "Sita", kind: "woman", skin: "#e9a877", shade: "#d58f5d", cloth: "#d93a2b", trim: GOLD, hair: "#241f3d", head: "none", mark: "bindi", prop: "lotus" },
  lakshmana: { name: "Lakshmana", kind: "man", skin: "#e3a06c", shade: "#cc8752", cloth: "#1f8a5b", trim: GOLD, sash: "#f0801f", hair: "#3a2430", head: "crown", mark: "tilak", prop: "bow", stern: true },
  hanuman: { name: "Hanuman", kind: "monkey", skin: "#f3b48a", shade: "#c4581f", cloth: "#d93a2b", trim: GOLD, hair: "#dd6f27", head: "crown", mark: "tilak", prop: "mace" },
  ravana: { name: "Ravana", kind: "man", skin: "#b9714a", shade: "#9c5a37", cloth: "#6b1f4e", trim: GOLD, sash: "#d93a2b", hair: "#1d1830", head: "tallcrown", moustache: true, mark: "lines", prop: "sword", heads: true, stern: true },
  dasharatha: { name: "Dasharatha", kind: "man", skin: "#dc9a68", shade: "#c4814f", cloth: "#2f3da0", trim: GOLD, sash: "#d93a2b", hair: "#f2efe9", head: "tallcrown", beard: "short", moustache: true, mark: "tilak", old: true },
  kaikeyi: { name: "Kaikeyi", kind: "woman", skin: "#dd9763", shade: "#c67f4b", cloth: "#7a2a86", trim: GOLD, hair: "#2b1a2e", head: "crown", mark: "bindi", stern: true },
  bharata: { name: "Bharata", kind: "man", skin: "#7fb0dc", shade: "#6598c6", cloth: "#f0801f", trim: "#fff1d0", sash: "#fff1d0", hair: "#241f3d", head: "topknot", mark: "tilak", prop: "sandals" },
  guru: { name: "Vishvamitra", kind: "man", skin: "#d18f5e", shade: "#b97646", cloth: "#f0801f", trim: "#d93a2b", hair: "#f2efe9", head: "topknot", beard: "long", moustache: true, mark: "lines", prop: "staff", old: true },
  shabari: { name: "Shabari", kind: "woman", skin: "#a86a43", shade: "#8f5432", cloth: "#1f8a5b", trim: "#ffcf5c", hair: "#e9e4df", head: "veil", mark: "bindi", prop: "basket", old: true },
  jatayu: { name: "Jatayu", kind: "bird", skin: "#f4d9b8", shade: "#8a5a3c", cloth: "#a7663f", trim: "#f2efe9", hair: "#6d4229" },
  sugriva: { name: "Sugriva", kind: "monkey", skin: "#eec39c", shade: "#8b5a2e", cloth: "#2f3da0", trim: GOLD, hair: "#b98042", head: "tallcrown", mark: "tilak" },
  janaka: { name: "Janaka", kind: "man", skin: "#e0a06e", shade: "#c98654", cloth: "#1f8a5b", trim: GOLD, sash: "#ffb81c", hair: "#5a4a52", head: "crown", beard: "short", moustache: true, mark: "tilak" },
  manthara: { name: "Manthara", kind: "woman", skin: "#b57a52", shade: "#9c633d", cloth: "#5d6472", trim: "#c9a24a", hair: "#a7a2a8", head: "veil", mark: "bindi", stern: true, old: true },
  guha: { name: "Guha", kind: "man", skin: "#9a5f3c", shade: "#824c2d", cloth: "#1b8c9c", trim: "#ffcf5c", hair: "#241f3d", head: "turban", moustache: true, prop: "oar" },
  muni: { name: "The sage", kind: "man", skin: "#c98a5c", shade: "#b07245", cloth: "#ffcf5c", trim: "#f0801f", hair: "#8c838c", head: "topknot", beard: "long", moustache: true, mark: "lines", prop: "pot" },
  marica: { name: "Marica", kind: "man", skin: "#7da05a", shade: "#668747", cloth: "#6b1f4e", trim: GOLD, hair: "#2a2436", head: "none", moustache: true, horns: true, stern: true },
  angada: { name: "Angada", kind: "monkey", skin: "#f0c49e", shade: "#7c5230", cloth: "#1f8a5b", trim: GOLD, hair: "#a06a38", head: "crown" },
  jambavan: { name: "Jambavan", kind: "monkey", skin: "#c99a72", shade: "#2f2634", cloth: "#f0801f", trim: "#fff1d0", hair: "#4a3d4c", head: "none", old: true, prop: "staff" },
  surasa: { name: "Surasa", kind: "woman", skin: "#58b0a0", shade: "#439685", cloth: "#14606e", trim: "#ffcf5c", hair: "#0f4450", head: "crown", mark: "bindi", stern: true },
  sushena: { name: "Sushena", kind: "monkey", skin: "#e8c7a6", shade: "#8f8790", cloth: "#fff1d0", trim: "#1f8a5b", hair: "#bdb5ba", head: "none", old: true, prop: "pot" },
  vibhishana: { name: "Vibhishana", kind: "man", skin: "#c58556", shade: "#ad6d41", cloth: "#1b8c9c", trim: GOLD, sash: "#fff1d0", hair: "#241f3d", head: "crown", moustache: true, mark: "tilak" },
  valmiki: { name: "Valmiki", kind: "man", skin: "#bd7e52", shade: "#a4673d", cloth: "#fff1d0", trim: "#d93a2b", hair: "#dcd6d2", head: "topknot", beard: "long", moustache: true, mark: "lines", prop: "palm", old: true },
  squirrel: { name: "The squirrel", kind: "squirrel", skin: "#f6e0bd", shade: "#7a5232", cloth: "#b98042", trim: "#f6e0bd", hair: "#8c5d35" },
};

export type CharacterId = keyof typeof cast;
export const characterName = (id: string) => cast[id]?.name ?? "";

/** Characters who appear beside exercises, chosen to fit the part of the story. */
export const companions: Record<string, string[]> = {
  bala: ["rama", "sita", "lakshmana", "guru", "dasharatha", "janaka"],
  ayodhya: ["rama", "sita", "bharata", "kaikeyi", "guha", "lakshmana"],
  aranya: ["sita", "lakshmana", "shabari", "jatayu", "rama", "muni"],
  kishkindha: ["hanuman", "sugriva", "rama", "lakshmana", "angada"],
  sundara: ["hanuman", "sita", "jambavan", "angada", "ravana"],
  yuddha: ["rama", "hanuman", "squirrel", "vibhishana", "sita", "ravana"],
};
