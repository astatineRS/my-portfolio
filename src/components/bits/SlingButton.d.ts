import type { ReactNode } from 'react';

export type SlingButtonProps = {
  children?: ReactNode;
  onSend?: () => void;
  padColor?: string;
  iconColor?: string;
  accentColor?: string;
  wellColor?: string;
  bandColor?: string;
  size?: number;
  strokeWidth?: number;
  armAt?: number;
  maxPull?: number;
  flight?: number;
  particles?: number;
  spread?: number;
  axis?: 'any' | 'horizontal' | 'vertical';
  tapSends?: boolean;
  ariaLabel?: string;
  className?: string;
};
export default function SlingButton(props: SlingButtonProps): JSX.Element;
