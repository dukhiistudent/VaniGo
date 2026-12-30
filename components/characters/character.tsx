import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { cast, type Mood } from "./cast";

const INK = "#241f3d";

const Eyes = ({ x = 100, y = 78, gap = 17, stern, old }: { x?: number; y?: number; gap?: number; stern?: boolean; old?: boolean }) => (
  <>
    <g className="ch-eyes">
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={x + s * gap} cy={y} rx="7.5" ry="8.5" fill="#fff" />
          <circle cx={x + s * gap + 0.8} cy={y + 0.8} r="4.6" fill={INK} />
          <circle cx={x + s * gap + 2.6} cy={y - 1.4} r="1.6" fill="#fff" />
        </g>
      ))}
    </g>
    <g className="ch-brows" fill="none" stroke={old ? "#cfc7c4" : INK} strokeWidth="3.6" strokeLinecap="round">
      <path d={stern ? `M${x - gap - 9} ${y - 16}l16 5` : `M${x - gap - 8} ${y - 13}q8 -5 15 0`} />
      <path d={stern ? `M${x + gap + 9} ${y - 16}l-16 5` : `M${x + gap + 8} ${y - 13}q-8 -5 -15 0`} />
    </g>
  </>
);

const Mouth = ({ mood, y = 101, x = 100 }: { mood: Mood; x?: number; y?: number }) => {
  if (mood === "happy")
    return (
      <g>
        <path d={`M${x - 12} ${y - 3}h24a12 12 0 0 1 -24 0z`} fill="#7d1f2c" />
        <path d={`M${x - 10} ${y - 3}h20v3.5h-20z`} fill="#fff" />
      </g>
    );
  if (mood === "sad")
    return <path d={`M${x - 8} ${y + 4}q8 -8 16 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
  return (
    <g>
      <path className="ch-smile" d={`M${x - 9} ${y - 1}q9 8 18 0`} fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      {mood === "talk" && <ellipse className="ch-mouth" cx={x} cy={y + 1} rx="8" ry="6.5" fill="#7d1f2c" />}
    </g>
  );
};

const Crown = ({ tall, trim }: { tall?: boolean; trim: string }) => (
  <g>
    <path d={tall ? "M68 54L74 20Q100 -14 126 20L132 54Q100 42 68 54z" : "M69 54L66 28L84 38L100 14L116 38L134 28L131 54Q100 42 69 54z"} fill="#ffb81c" />
    <path d="M67 48Q100 36 133 48V57Q100 45 67 57z" fill="#e8930c" />
    <circle cx="100" cy={tall ? 26 : 34} r="5.5" fill={trim === "#ffb81c" ? "#d93a2b" : trim} />
    {tall && <path d="M80 33q20 -13 40 0" fill="none" stroke="#e8930c" strokeWidth="4" />}
    <circle cx="100" cy={tall ? 0 : 13} r="4.5" fill="#d93a2b" />
  </g>
);

const Prop = ({ kind }: { kind?: string }) => {
  switch (kind) {
    case "bow":
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M40 124Q6 176 40 232" stroke="#8a4b22" strokeWidth="7" />
          <path d="M40 124V232" stroke="#fff1d0" strokeWidth="2.2" />
          <path d="M29 146l7 -6M29 210l7 6" stroke="#ffb81c" strokeWidth="5" />
        </g>
      );
    case "mace":
      return (
        <g>
          <path d="M36 176L20 104" stroke="#e8930c" strokeWidth="8" strokeLinecap="round" />
          <circle cx="17" cy="90" r="19" fill="#ffb81c" />
          <path d="M1 86q16 -9 33 0M1 96q16 9 33 0" stroke="#e8930c" strokeWidth="3.5" fill="none" />
          <path d="M12 73l5 -10l5 10z" fill="#e8930c" />
        </g>
      );
    case "staff":
      return <path d="M36 92V236" stroke="#8a4b22" strokeWidth="7" strokeLinecap="round" />;
    case "oar":
      return <g><path d="M36 96V216" stroke="#b5763f" strokeWidth="7" strokeLinecap="round" /><path d="M25 200h22l-3 36q-8 6 -16 0z" fill="#8a4b22" /></g>;
    case "sword":
      return <g><path d="M36 172L18 104Q34 116 44 168z" fill="#e4ecf5" /><path d="M26 174l22 -6" stroke="#ffb81c" strokeWidth="7" strokeLinecap="round" /></g>;
    case "lotus":
      return (
        <g>
          <path d="M37 178V150" stroke="#1f8a5b" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M37 152Q14 146 18 126Q30 130 37 152z M37 152Q60 146 56 126Q44 130 37 152z" fill="#f7a3bb" />
          <path d="M37 154Q22 134 37 116Q52 134 37 154z" fill="#f0668c" />
        </g>
      );
    case "sandals":
      return <g fill="#ffb81c" stroke="#b8700a" strokeWidth="2.5"><path d="M18 158q-3 -20 8 -21q9 1 7 21q-1 12 -7 12q-7 0 -8 -12z" /><path d="M40 158q-3 -20 8 -21q9 1 7 21q-1 12 -7 12q-7 0 -8 -12z" /><circle cx="26" cy="147" r="2.6" fill="#d93a2b" stroke="none" /><circle cx="48" cy="147" r="2.6" fill="#d93a2b" stroke="none" /></g>;
    case "basket":
      return <g><circle cx="24" cy="164" r="7" fill="#d93a2b" /><circle cx="38" cy="160" r="7.5" fill="#b8283a" /><circle cx="51" cy="164" r="7" fill="#d93a2b" /><path d="M12 166h52l-7 27q-19 8 -38 0z" fill="#c98a3d" /><path d="M14 176h48" stroke="#8a5a22" strokeWidth="3.5" /></g>;
    case "pot":
      return <g><path d="M25 162h24q13 10 8 24q-20 14 -40 0q-5 -14 8 -24z" fill="#d9903a" /><path d="M23 158h28v6h-28z" fill="#a8641c" /></g>;
    case "palm":
      return <g><path d="M12 150h52v11h-52z M14 164h52v11h-52z" fill="#f0d59a" /><path d="M18 156h38M20 170h38" stroke="#8a5a22" strokeWidth="2" strokeDasharray="5 3" /></g>;
    default:
      return null;
  }
};

/** Both arms hang from the shoulder so moods can swing them. */
const Arms = ({ skin, trim, prop, sleeve }: { skin: string; trim: string; prop?: string; sleeve?: string }) => (
  <>
    <g className="ch-arm ch-arm-l">
      <Prop kind={prop} />
      <path d="M66 134Q42 146 38 178" fill="none" stroke={skin} strokeWidth="17" strokeLinecap="round" />
      {sleeve && <path d="M66 134Q54 140 49 149" fill="none" stroke={sleeve} strokeWidth="20" strokeLinecap="round" />}
      <path d="M46 160l-16 -5" stroke={trim} strokeWidth="5.5" strokeLinecap="round" />
    </g>
    <g className="ch-arm ch-arm-r">
      <path d="M134 134Q158 146 162 178" fill="none" stroke={skin} strokeWidth="17" strokeLinecap="round" />
      {sleeve && <path d="M134 134Q146 140 151 149" fill="none" stroke={sleeve} strokeWidth="20" strokeLinecap="round" />}
      <path d="M154 160l16 -5" stroke={trim} strokeWidth="5.5" strokeLinecap="round" />
    </g>
  </>
);

const Mark = ({ kind }: { kind?: string }) =>
  kind === "tilak" ? <path d="M96 60v9q4 5 8 0v-9" fill="none" stroke="#d93a2b" strokeWidth="3" />
  : kind === "bindi" ? <circle cx="100" cy="66" r="3.8" fill="#d93a2b" />
  : kind === "lines" ? <path d="M86 61h28M87 66h26" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
  : null;

const Person = ({ id, mood }: { id: string; mood: Mood }) => {
  const c = cast[id];
  const woman = c.kind === "woman";
  const monkey = c.kind === "monkey";
  const limb = monkey ? c.hair : c.skin;
  return (
    <>
      <g className="ch-body">
        {monkey && <path className="ch-tail" d="M132 204Q190 214 182 160Q178 132 160 142" fill="none" stroke={c.hair} strokeWidth="11" strokeLinecap="round" />}
        {/* legs */}
        {!woman && <path d="M80 230v10M120 230v10" stroke={limb} strokeWidth="17" strokeLinecap="round" />}
        {/* long hair behind a woman's shoulders */}
        {woman && c.head !== "veil" && <path d="M64 74Q54 150 70 176H130Q146 150 136 74z" fill={c.hair} />}
        {/* torso */}
        <path d="M66 132Q100 116 134 132L128 190H72z" fill={woman ? c.cloth : limb} />
        {/* skirt or dhoti */}
        <path d={woman ? "M72 182H128L148 240H52z" : "M70 178Q100 188 130 178L142 235Q121 243 101 231Q81 243 58 235z"} fill={c.cloth} />
        <path d={woman ? "M55 230L145 230L148 240H52z" : "M69 176Q100 188 131 176V186Q100 198 69 186z"} fill={c.trim} />
        {!woman && <path d="M93 192L101 232L109 192z" fill={c.trim} opacity=".75" />}
        {woman && <path d="M134 131Q96 150 70 188L82 196Q112 160 138 148z" fill={c.trim} />}
        {c.sash && <path d="M72 130Q92 160 130 180L132 168Q100 152 88 126z" fill={c.sash} />}
        {!woman && <path d="M80 129Q100 156 120 129" fill="none" stroke={c.trim} strokeWidth="5" strokeLinecap="round" />}
        <Arms skin={limb} trim={c.trim} prop={c.prop} sleeve={woman ? c.cloth : undefined} />
      </g>
      <g className="ch-head">
        {c.heads && (
          <g className="ch-heads">
            {[5, -4, 4, -3, 3, -2, 2, -1, 1].map((k) => (
              <g key={k} transform={`translate(${100 + Math.sign(k) * [0, 48, 80, 107, 130, 149][Math.abs(k)]} ${78 + Math.abs(k) * 3}) scale(${[0, 0.68, 0.58, 0.49, 0.41, 0.34][Math.abs(k)]})`}>
                <path d="M-26 -18L-22 -44Q0 -66 22 -44L26 -18z" fill="#e8930c" />
                <rect x="-28" y="-26" width="56" height="58" rx="25" fill={c.shade} />
                <circle cx="-10" cy="0" r="5" fill={INK} /><circle cx="12" cy="0" r="5" fill={INK} />
                <path d="M-18 -11l13 4M20 -11l-13 4" stroke={INK} strokeWidth="4" />
                <path d="M-17 14Q0 4 17 14" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}
        {/* neck */}
        <path d="M89 104h22v24q-11 9 -22 0z" fill={monkey ? c.hair : c.shade} />
        {c.head === "veil" && <path d="M58 132Q48 40 100 36Q152 40 142 132Q124 108 100 108Q76 108 58 132z" fill={c.cloth} />}
        {/* ears */}
        <circle cx="62" cy="84" r={monkey ? 13 : 9} fill={monkey ? c.hair : c.skin} />
        <circle cx="138" cy="84" r={monkey ? 13 : 9} fill={monkey ? c.hair : c.skin} />
        {monkey && <><circle cx="62" cy="84" r="7" fill={c.skin} /><circle cx="138" cy="84" r="7" fill={c.skin} /></>}
        {!monkey && <><circle cx="60" cy="97" r="4.8" fill="#ffb81c" /><circle cx="140" cy="97" r="4.8" fill="#ffb81c" /></>}
        {c.horns && <path d="M70 52Q54 44 56 22Q70 32 84 46zM130 52Q146 44 144 22Q130 32 116 46z" fill="#fff1d0" />}
        {/* face */}
        <path d="M64 74Q64 40 100 40Q136 40 136 74V84Q136 118 100 118Q64 118 64 84z" fill={monkey ? c.hair : c.skin} />
        {monkey && <path d="M100 66Q82 54 72 70Q66 84 76 92Q72 114 100 115Q128 114 124 92Q134 84 128 70Q118 54 100 66z" fill={c.skin} />}
        {/* hair */}
        {!monkey && c.head !== "veil" && (woman ? <path d="M63 80Q58 34 100 34Q142 34 137 80Q132 56 100 54Q68 56 63 80z" fill={c.hair} /> : <path d="M63 82Q58 36 100 36Q142 36 137 82Q134 68 130 60Q100 48 70 60Q66 68 63 82z" fill={c.hair} />)}
        {c.head === "veil" && <path d="M68 70Q74 50 100 48Q126 50 132 70Q122 58 100 56Q78 58 68 70z" fill={c.hair} />}
        {c.head === "none" && woman && <><path d="M100 36V52" stroke="#d93a2b" strokeWidth="4" /><path d="M66 60Q100 40 134 60" fill="none" stroke="#ffb81c" strokeWidth="4" /><circle cx="134" cy="52" r="9" fill="#f0668c" /><circle cx="134" cy="52" r="3.6" fill="#ffb81c" /></>}
        {c.head === "topknot" && <><ellipse cx="100" cy="26" rx="16" ry="15" fill={c.hair} /><path d="M86 36q14 6 28 0" stroke="#d93a2b" strokeWidth="5" fill="none" strokeLinecap="round" /></>}
        {c.head === "turban" && <><path d="M62 60Q60 26 100 24Q140 26 138 60Q100 42 62 60z" fill="#ffb81c" /><path d="M66 48Q100 24 134 48M74 34Q100 40 128 32" stroke="#e8930c" strokeWidth="4" fill="none" /></>}
        {(c.head === "crown" || c.head === "tallcrown") && <Crown tall={c.head === "tallcrown"} trim={c.trim} />}
        <Mark kind={c.mark} />
        <Eyes stern={c.stern} old={c.old && c.kind !== "monkey"} />
        {!monkey && <path d="M97 88q3 4 6 0" fill="none" stroke={c.shade} strokeWidth="3.4" strokeLinecap="round" />}
        {monkey && <path d="M94 88h12l-6 6z" fill={c.shade} />}
        {c.beard === "long" && <path d="M66 90Q70 100 84 96Q100 90 116 96Q130 100 134 90Q138 130 118 146Q100 168 82 146Q62 130 66 90z" fill={c.hair} />}
        {c.beard === "short" && <path d="M65 88Q72 98 84 96Q100 91 116 96Q128 98 135 88Q136 120 116 126Q100 132 84 126Q64 120 65 88z" fill={c.hair} />}
        <Mouth mood={mood} y={c.beard ? 106 : 102} />
        {c.moustache && <path d={c.stern ? "M100 95Q84 88 74 98Q66 100 64 90Q66 110 84 105Q94 102 100 97Q106 102 116 105Q134 110 136 90Q134 100 126 98Q116 88 100 95z" : "M100 94Q86 90 77 100Q92 104 100 98Q108 104 123 100Q114 90 100 94z"} fill={c.beard ? "#d9d2cc" : c.hair} />}
        {c.old && !c.beard && <path d="M76 92q-3 4 0 8M124 92q3 4 0 8" stroke={c.shade} strokeWidth="2.6" fill="none" strokeLinecap="round" />}
      </g>
    </>
  );
};

const Bird = ({ id, mood }: { id: string; mood: Mood }) => {
  const c = cast[id];
  const feather = (k: number) => `M${66 - k * 4} ${132 + k * 10}Q${22 - k * 3} ${150 + k * 17} ${18 + k * 7} ${198 + k * 11}Q${54} ${188 + k * 9} ${72} ${152 + k * 10}z`;
  const wing = <>{[2, 1, 0].map((k) => <path key={k} d={feather(k)} fill={k === 1 ? c.shade : c.hair} />)}</>;
  return (
    <>
      <g className="ch-body">
        <path d="M80 214L68 240H132L120 214z" fill={c.hair} />
        <path d="M86 226v12M114 226v12" stroke="#ffb81c" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 158Q60 112 100 112Q140 112 140 158Q140 226 100 226Q60 226 60 158z" fill={c.cloth} />
        <path d="M78 164Q100 146 122 164Q120 212 100 216Q80 212 78 164z" fill={c.skin} opacity=".55" />
        <path d="M86 172q7 7 14 0q7 7 14 0M88 188q6 7 12 0q6 7 12 0" fill="none" stroke={c.shade} strokeWidth="3" strokeLinecap="round" />
        <g className="ch-arm ch-arm-l">{wing}</g>
        <g className="ch-arm ch-arm-r"><g transform="translate(200 0) scale(-1 1)">{wing}</g></g>
      </g>
      <g className="ch-head">
        <path d="M64 124Q72 104 100 104Q128 104 136 124Q124 142 112 130Q100 144 88 130Q76 142 64 124z" fill={c.trim} />
        <path d="M72 80Q72 44 100 44Q128 44 128 80Q128 116 100 116Q72 116 72 80z" fill={c.skin} />
        <path d="M88 48Q82 28 92 22Q96 34 100 44Q104 26 114 24Q116 38 112 48z" fill={c.hair} />
        <Eyes y={74} gap={14} old />
        <path d="M86 88Q100 78 114 88Q114 104 101 118Q96 104 86 98z" fill="#ffb81c" />
        <path d="M88 95q12 -4 24 0" stroke="#b8700a" strokeWidth="2.6" fill="none" />
        {mood === "talk" && <path className="ch-mouth" d="M92 98h16l-7 14z" fill="#7d1f2c" />}
        {mood === "sad" && <path d="M80 92q-4 8 0 10q5 -2 0 -10z" fill="#8fc7f0" />}
      </g>
    </>
  );
};

const Squirrel = ({ id, mood }: { id: string; mood: Mood }) => {
  const c = cast[id];
  return (
    <>
      <g className="ch-body">
        <path className="ch-tail" d="M128 226Q196 224 184 150Q174 100 138 112Q166 134 146 164Q134 186 122 200z" fill={c.hair} />
        <path d="M70 184Q70 140 100 140Q130 140 130 184Q132 236 100 236Q68 236 70 184z" fill={c.cloth} />
        <path d="M83 186Q100 168 117 186Q118 226 100 228Q82 226 83 186z" fill={c.skin} />
        <path d="M84 232h-10M116 232h10" stroke={c.shade} strokeWidth="11" strokeLinecap="round" />
        <g className="ch-arm ch-arm-l"><path d="M76 158Q62 172 76 184" fill="none" stroke={c.hair} strokeWidth="12" strokeLinecap="round" /></g>
        <g className="ch-arm ch-arm-r"><path d="M124 158Q138 172 124 184" fill="none" stroke={c.hair} strokeWidth="12" strokeLinecap="round" /></g>
        <path d="M82 186q2 -16 18 -16t18 16q-3 13 -18 13t-18 -13z" fill="#9aa3b5" />
      </g>
      <g className="ch-head">
        <path d="M66 74Q62 46 78 50Q88 56 88 70zM134 74Q138 46 122 50Q112 56 112 70z" fill={c.hair} />
        <path d="M58 104Q58 64 100 64Q142 64 142 104Q142 142 100 142Q58 142 58 104z" fill={c.cloth} />
        <path d="M92 64h5v28h-5zM103 64h5v28h-5zM82 67h5v20h-5zM113 67h5v20h-5z" fill={c.shade} />
        <path d="M70 116Q78 100 100 108Q122 100 130 116Q128 140 100 140Q72 140 70 116z" fill={c.skin} />
        <Eyes y={100} gap={19} />
        <path d="M95 112h10l-5 6z" fill={INK} />
        <Mouth mood={mood} y={124} />
      </g>
    </>
  );
};

type CharacterProps = {
  id: string;
  mood?: Mood;
  size?: number;
  className?: string;
  /** Crop to head and shoulders, for round portraits. */
  portrait?: boolean;
  still?: boolean;
  label?: string;
  children?: ReactNode;
};

export const Character = ({ id, mood = "idle", size, className, portrait, still, label }: CharacterProps) => {
  const c = cast[id];
  if (!c) return null;
  const Rig = c.kind === "bird" ? Bird : c.kind === "squirrel" ? Squirrel : Person;
  return (
    <svg
      viewBox={portrait ? "38 -8 124 150" : "0 -12 200 260"}
      width={size}
      className={cn("ch", `ch-${mood}`, still && "ch-still", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ overflow: portrait ? "hidden" : "visible" }}
    >
      {!portrait && <ellipse className="ch-shadow" cx="100" cy="243" rx="54" ry="6" fill="#241f3d" opacity=".16" />}
      <g className="ch-jump">
        <Rig id={id} mood={mood} />
      </g>
    </svg>
  );
};
