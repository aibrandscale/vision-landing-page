import React from "react";
import { cn } from "@/lib/utils";

type BGVariantType =
  | "dots"
  | "diagonal-stripes"
  | "grid"
  | "horizontal-lines"
  | "vertical-lines"
  | "checkerboard";

type BGMaskType =
  | "fade-center"
  | "fade-edges"
  | "fade-top"
  | "fade-bottom"
  | "fade-left"
  | "fade-right"
  | "fade-x"
  | "fade-y"
  | "none";

type BGPatternProps = React.ComponentProps<"div"> & {
  variant?: BGVariantType;
  mask?: BGMaskType;
  size?: number;
  fill?: string;
};

const maskStyles: Record<BGMaskType, string> = {
  "fade-edges": "radial-gradient(ellipse at center, #000, transparent)",
  "fade-center": "radial-gradient(ellipse at center, transparent, #000)",
  "fade-top": "linear-gradient(to bottom, transparent, #000)",
  "fade-bottom": "linear-gradient(to bottom, #000, transparent)",
  "fade-left": "linear-gradient(to right, transparent, #000)",
  "fade-right": "linear-gradient(to right, #000, transparent)",
  "fade-x": "linear-gradient(to right, transparent, #000, transparent)",
  "fade-y": "linear-gradient(to bottom, transparent, #000, transparent)",
  none: "",
};

function getBgImage(variant: BGVariantType, fill: string, size: number) {
  switch (variant) {
    case "dots":
      return `radial-gradient(${fill} 1px, transparent 1px)`;
    case "grid":
      return `linear-gradient(to right, ${fill} 1px, transparent 1px), linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
    case "diagonal-stripes":
      return `repeating-linear-gradient(45deg, ${fill}, ${fill} 1px, transparent 1px, transparent ${size}px)`;
    case "horizontal-lines":
      return `linear-gradient(to bottom, ${fill} 1px, transparent 1px)`;
    case "vertical-lines":
      return `linear-gradient(to right, ${fill} 1px, transparent 1px)`;
    case "checkerboard":
      return `linear-gradient(45deg, ${fill} 25%, transparent 25%), linear-gradient(-45deg, ${fill} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${fill} 75%), linear-gradient(-45deg, transparent 75%, ${fill} 75%)`;
    default:
      return undefined;
  }
}

const BGPattern = ({
  variant = "grid",
  mask = "none",
  size = 24,
  fill = "rgba(255,255,255,0.06)",
  className,
  style,
  ...props
}: BGPatternProps) => {
  const bgSize = `${size}px ${size}px`;
  const backgroundImage = getBgImage(variant, fill, size);
  const maskImage = maskStyles[mask] || undefined;

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      style={{
        backgroundImage,
        backgroundSize: bgSize,
        ...(maskImage
          ? {
              maskImage,
              WebkitMaskImage: maskImage,
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }
          : {}),
        ...style,
      }}
      {...props}
    />
  );
};

BGPattern.displayName = "BGPattern";
export { BGPattern };
