export const VS = {
  bg0: "#000000",
  bg1: "#040313",
  bg2: "#0a0518",
  bg3: "#190d2e",
  surface0: "#0d0d10",
  surface1: "#151515",
  surface2: "#17191b",
  surface3: "#1a1c1d",

  fg: "#ffffff",
  fgStrong: "#fffdfa",
  fgMuted: "#d5dbe6",
  fgDim: "#adb0b7",
  fgFaint: "#6b707a",

  accent400: "#a366ff",
  accent500: "#8c45ff",
  accent600: "#814ac8",
  accent700: "#5a1fb8",
  accent800: "#3f0fc9",
  accent900: "#190d2e",

  accent2: "#df7afe",
  accentBlue: "#0055fe",
  accentLime: "#c7ff7d",
  accentPink: "#ff8299",

  borderSoft: "rgba(216, 231, 242, 0.07)",
  borderStrong: "rgba(216, 231, 242, 0.14)",

  glowPurple: "rgba(140, 69, 255, 0.45)",
  glowPurpleSoft: "rgba(140, 69, 255, 0.18)",
} as const;

export type VSColor = keyof typeof VS;
