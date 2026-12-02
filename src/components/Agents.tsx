import { agentPipeline, agentStack } from '@/content';

export default function Agents() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="border-t border-line bg-field-deep py-24 md:py-32">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10">
        <h2 id="agents-title" className="display max-w-[16ch] text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.88] text-stock">
          I edit video by directing agents.
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-mist">
          The videos stay off this page. What matters is the system behind them: seven steps, each run by an agent, each checked by me before the next one starts.
        </p>

        <ol className="relative mt-16 grid gap-px overflow-hidden rounded-[14px] bg-line md:grid-cols-2 lg:grid-cols-7">
          {agentPipeline.map((s, i) => (
            <li key={s.step} className="relative flex flex-col bg-field p-6 lg:min-h-[300px]">
              <span className="data text-[13px] text-lanyard">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display mt-5 text-[34px] font-extrabold leading-none text-stock">{s.step}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-mist lg:mt-auto">{s.detail}</p>
              {i < agentPipeline.length - 1 && (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute right-3 top-6 hidden h-5 w-5 text-stock/30 lg:block">
                  <path d="M4 12h15M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h3 className="display-wide text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight text-stock">The same thinking runs the company.</h3>
            <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-mist">
              At SYINQ, n8n workflows connect Slack, Claude and Notion into an always-on operating brain: notes turn into tasks, research gets filed, and
              decisions are logged where the team can find them. Agents compress the work. Judgment and accountability stay with people.
            </p>
          </div>
          <div>
            <h3 className="display-wide text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight text-stock">Models and tools I work with daily</h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {agentStack.map((t) => (
                <li key={t} className="rounded-full px-4 py-2 text-[15px] font-medium text-stock shadow-[inset_0_0_0_1px_var(--line)]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
