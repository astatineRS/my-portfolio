import type { CSSProperties } from 'react';

export type LogoItem = { src: string; alt: string; title?: string; href?: string; hoverColor?: string };
export type LogoLoopProps = {
  logos: LogoItem[];
  speed?: number;
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  labels?: 'none' | 'inline' | 'below' | 'hover';
  scrollBoost?: number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};
export default function LogoLoop(props: LogoLoopProps): JSX.Element;
