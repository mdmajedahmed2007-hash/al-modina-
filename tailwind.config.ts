import type { Config } from "tailwindcss";
export default { content:["./src/**/*.{ts,tsx}"], theme:{extend:{colors:{cream:"#FBF3E2",sand:"#F3E4C8",navy:"#14264C",deep:"#0C1834",gold:"#B8860B",goldl:"#C9A227",orange:"#F27D16"},fontFamily:{display:["var(--font-display)","serif"]}}}, plugins:[] } satisfies Config;
