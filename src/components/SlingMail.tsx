'use client';

import { PaperPlaneTilt } from '@phosphor-icons/react';
import { briefMailto, contact, services } from '@/content';
import SlingButton from './bits/SlingButton';

/* Pull back and let go, tap, or press Enter to start an email. */
export default function SlingMail() {
  return (
    <div className="mt-9 flex items-center gap-6">
      <SlingButton
        // Lets the launch play before the mail app opens.
        onSend={() => window.setTimeout(() => (window.location.href = briefMailto), 350)}
        padColor="#111816"
        iconColor="#f2d43d"
        accentColor="#111816"
        wellColor="#d9bc2c"
        bandColor="#6b5d14"
        size={64}
        ariaLabel="Email me"
        className="shrink-0"
      >
        <PaperPlaneTilt size={26} weight="fill" className="-rotate-45" aria-hidden="true" />
      </SlingButton>
      <div className="min-w-0">
        <a href={briefMailto} className="display block w-fit break-all py-1 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold underline decoration-2 underline-offset-[0.2em]">
          {contact.email}
        </a>
        <p className="text-[15px]">{services.sling}</p>
      </div>
    </div>
  );
}
