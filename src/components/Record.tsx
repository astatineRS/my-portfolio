import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { certifications, experience, milestones, recognition } from '@/content';

export default function Record() {
  return (
    <section id="record" aria-labelledby="record-title" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 id="record-title" className="display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock">
          The record.
        </h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="display-wide text-2xl font-bold text-stock">Experience</h3>
            <ol className="mt-6">
              {experience.map((e) => (
                <li key={e.role} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <p className="data pt-1 text-[13px] text-mist">{e.when}</p>
                  <div>
                    <p className="text-[19px] font-semibold text-stock">{e.role}</p>
                    <p className="text-[15px] text-mist">{e.org}</p>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-stock/80">{e.note}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="display-wide mt-14 text-2xl font-bold text-stock">Milestones</h3>
            <ol className="relative mt-6 space-y-5 border-l border-line pl-6">
              {milestones.map((m, i) => (
                <li key={i} className="relative">
                  <span aria-hidden="true" className="absolute -left-[29px] top-[7px] h-[9px] w-[9px] rounded-full bg-lanyard" />
                  <p className="data text-[13px] text-lanyard">{m.year}</p>
                  <p className="mt-1 max-w-[58ch] text-[16px] leading-relaxed text-stock/90">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-6">
            <div className="stock p-6 sm:p-8">
              <h3 className="display-wide text-2xl font-bold">Recognition</h3>
              <ul className="mt-5 space-y-4">
                {recognition.map((r) => (
                  <li key={r.title}>
                    <p className="font-semibold">{r.title}</p>
                    <p className="text-[15px] text-ink-soft">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] p-6 shadow-[inset_0_0_0_1px_var(--line)] sm:p-8">
              <h3 className="display-wide text-2xl font-bold text-stock">Certifications</h3>
              <ul className="mt-5 space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-stock">{c.title}</p>
                      <p className="text-[14px] text-mist">{c.issuer}</p>
                    </div>
                    {c.href && (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title} on Credly`} className="mt-1 text-mist hover:text-lanyard">
                        <ArrowUpRight size={18} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] p-6 shadow-[inset_0_0_0_1px_var(--line)] sm:p-8">
              <h3 className="display-wide text-2xl font-bold text-stock">Education</h3>
              <p className="mt-4 font-semibold text-stock">B.Tech, Computer Science Engineering</p>
              <p className="text-[15px] text-mist">Cybersecurity specialisation, Bennett University</p>
              <p className="data mt-2 text-[13px] text-mist">2021 to 2025, CGPA 8.4</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
