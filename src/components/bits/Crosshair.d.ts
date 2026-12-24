import type { CSSProperties, RefObject } from 'react';

export type CrosshairProps = {
  color?: string;
  containerRef?: RefObject<HTMLElement> | null;
  thickness?: number;
  opacity?: number;
  lineStyle?: 'solid' | 'dashed' | 'dotted';
  gap?: number;
  fade?: number;
  smoothing?: number;
  showCoordinates?: boolean;
  targetEffect?: 'lock' | 'glitch' | 'none';
  targetSelector?: string;
  clickPulse?: boolean;
  style?: CSSProperties;
};
export default function Crosshair(props: CrosshairProps): JSX.Element;
