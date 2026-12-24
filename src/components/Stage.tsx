import Dots from '@/dots/Dots';

/* A live dot floor for phones to stand on. */
export default function Stage({ children, yellow = false, className = '' }: { children: React.ReactNode; yellow?: boolean; className?: string }) {
  return (
    <div data-board className={`relative overflow-hidden rounded-[14px] ${yellow ? 'bg-lanyard' : 'bg-field-deep'} ${className}`}>
      <div aria-hidden="true" className="absolute inset-0">
        <Dots scene="floor" theme={yellow ? 'yellow' : 'dark'} cols={96} colsSmall={48} label="" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
