import type { CSSProperties } from 'react';

export type LiquidItem = { title: string; image: string; background?: string; color?: string; imageScale?: number; alt?: string };
export type LiquidDragProps = {
  items?: LiquidItem[];
  duration?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
  titleSize?: number;
  imageSize?: number;
  fontFamily?: string;
  fontWeight?: number;
  maxDpr?: number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};
export default function LiquidDrag(props: LiquidDragProps): JSX.Element;
