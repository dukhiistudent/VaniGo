import type { ReactNode } from "react";

const tree = (x: number, y: number, s: number, i: number) => (
  <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 0V-60H6V0z" fill="#6d321a" />
    <circle cy="-92" r="46" fill="var(--near)" /><circle cx="-24" cy="-74" r="24" fill="var(--near)" /><circle cx="26" cy="-76" r="24" fill="var(--near)" />
    {[[-20, -108], [2, -118], [22, -102], [-30, -80], [-4, -90], [24, -76], [6, -66]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r="6" fill="var(--far)" />)}
  </g>
);
const palace = (x: number, s: number, i: number, wall = "#fff1d0", roof = "#d93a2b") => (
  <g key={i} transform={`translate(${x} 250) scale(${s})`}>
    <path d="M-80 0V-96H80V0z" fill={wall} /><path d="M-88 -96H88V-110H-88z" fill={roof} />
    <path d="M-40 -110V-150H40V-110z" fill={wall} /><path d="M-46 -150Q-44 -196 0 -204Q44 -196 46 -150z" fill={roof} /><path d="M0 -202V-226" stroke="#ffb81c" strokeWidth="6" /><circle cy="-228" r="6" fill="#ffb81c" />
    {[-66, 66].map((a) => <path key={a} d={`M${a - 16} -110Q${a - 14} -138 ${a} -142Q${a + 14} -138 ${a + 16} -110z`} fill="#ffb81c" />)}
    {[-52, 0, 52].map((a) => <path key={a} d={`M${a - 15} 0V-44Q${a - 13} -66 ${a} -72Q${a + 13} -66 ${a + 15} -44V0z`} fill="var(--deep)" />)}
    {[-18, 18].map((a) => <path key={a} d={`M${a - 8} -118v-14q8 -12 16 0v14z`} fill="var(--deep)" />)}
  </g>
);
const waves = (y: number, fill: string, r = 26) => <path fill={fill} d={`M0 ${y}${`q${r} -${r * 0.9} ${r * 2} 0`.repeat(Math.ceil(1200 / (r * 2)))}V250H0z`} />;
const ground = <path d="M0 226Q300 208 600 224T1200 220V250H0z" fill="var(--near)" />;

const art: Record<string, ReactNode> = {
  bala: <>{palace(160, 0.7, 1)}{palace(1040, 0.7, 2)}{palace(390, 0.86, 3, "#ffe1ea", "#1f8a5b")}{palace(810, 0.86, 4, "#ffe1ea", "#1f8a5b")}{palace(600, 1.02, 5)}{ground}</>,
  ayodhya: <><circle cx="600" cy="120" r="74" fill="#ffd36b" />{palace(150, 0.8, 1, "#ffe3cf", "#7a2a86")}{[340, 900, 1050, 1150].map((x, i) => tree(x, 226, 0.8 + (i % 2) * 0.2, i))}{waves(214, "#4aa3c9", 22)}{waves(232, "#2f7fae", 22)}</>,
  aranya: <><path d="M0 160Q200 90 400 150T800 140T1200 150V250H0z" fill="var(--far)" />{[60, 190, 330, 480, 720, 860, 1000, 1140].map((x, i) => tree(x, 234, 0.85 + (i % 3) * 0.16, i))}<path d="M560 232V178L604 146L648 178V232z" fill="#c98a3d" /><path d="M544 184L604 136L664 184z" fill="#8a5a22" /><path d="M590 232V196h28v36z" fill="var(--deep)" />{ground}</>,
  kishkindha: <><path d="M-40 250Q60 60 200 90Q300 20 420 120Q520 40 640 110Q760 10 880 100Q1010 40 1240 250z" fill="var(--far)" /><path d="M-20 250Q100 120 240 180Q360 90 500 190Q640 110 780 190Q920 100 1060 180Q1140 140 1220 250z" fill="var(--near)" />{[250, 640, 980].map((x) => <path key={x} d={`M${x - 34} 250V214q34 -58 68 0V250z`} fill="var(--deep)" />)}<path d="M0 236Q600 214 1200 236V250H0z" fill="var(--deep)" opacity=".5" /></>,
  sundara: <><circle cx="960" cy="70" r="36" fill="#fff6d8" />{[180, 420, 760].map((x, i) => <path key={x} d={`M${x} ${70 + i * 14}q16 -34 46 -18q22 -28 48 0q34 -10 34 18z`} fill="#fff" opacity=".85" />)}<path d="M1010 176L1050 120H1150L1200 176z" fill="#ffb81c" /><path d="M1064 120V86h16v34M1096 120V66h18v54M1130 120V88h14v32" fill="#d18a00" />{waves(180, "#3f8fcb", 34)}{waves(206, "#2f77bb", 34)}{waves(232, "var(--near)", 34)}</>,
  yuddha: <><circle cx="980" cy="66" r="30" fill="#ffe7ad" />{[[90, 40], [220, 90], [370, 30], [520, 76], [700, 36], [840, 100], [1130, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#fff" />)}{palace(240, 0.76, 1, "#8d7fd0", "#d93a2b")}{palace(960, 0.76, 2, "#8d7fd0", "#d93a2b")}{palace(600, 1, 3, "#a397df", "#f0801f")}<path d="M0 230Q600 212 1200 230V250H0z" fill="var(--deep)" />{Array.from({ length: 21 }, (_, i) => <g key={i} transform={`translate(${30 + i * 57} 232)`}><path d="M-11 0h22q-3 12 -11 12t-11 -12z" fill="#f0801f" /><path d="M0 -17q9 11 0 17q-9 -6 0 -17z" fill="#ffd34d" /></g>)}</>,
};

/** A strip of the painted landscape for each part of the story. */
export const Scene = ({ id, className }: { id: string; className?: string }) => (
  <svg viewBox="0 0 1200 250" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>{art[id]}</svg>
);
export const Logo = ({ size = 38 }: { size?: number }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden><rect width="48" height="48" rx="13" fill="#d93a2b" /><path d="M12 8Q36 24 12 40" fill="none" stroke="#ffb81c" strokeWidth="4.5" strokeLinecap="round" /><path d="M12 8V40" stroke="#fff" strokeWidth="1.8" /><path d="M9 24H37M31 17l8 7l-8 7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Flame = ({ size = 34 }: { size?: number }) => <svg viewBox="0 0 32 36" width={size} height={size} aria-hidden><path d="M16 1Q30 14 27 25Q24 35 16 35Q8 35 5 25Q3 16 10 11Q11 17 14 17Q18 11 16 1z" fill="#f0801f" /><path d="M16 17Q23 24 21 29Q19 33 16 33Q13 33 11 29Q10 24 16 17z" fill="#ffd34d" /></svg>;
export const Gem = ({ size = 32 }: { size?: number }) => <svg viewBox="0 0 34 34" width={size} height={size} aria-hidden><path d="M17 1L21 12L33 13L24 20L27 32L17 25L7 32L10 20L1 13L13 12z" fill="#ffb81c" stroke="#d18a00" strokeWidth="2" strokeLinejoin="round" /></svg>;
