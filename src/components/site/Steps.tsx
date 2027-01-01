interface Step {
  title: string;
  text: string;
}

export function Steps({ steps, tone = 'brand' }: { steps: readonly Step[]; tone?: 'brand' | 'ink' }) {
  const disc = tone === 'brand' ? 'bg-brand' : 'bg-primary';
  return (
    <ol>
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
          {i < steps.length - 1 && (
            <span aria-hidden className="absolute bottom-0 left-5 top-10 w-0.5 -translate-x-1/2 bg-border" />
          )}
          <span
            aria-hidden
            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ${disc}`}
          >
            {i + 1}
          </span>
          <div className="pt-1.5">
            <h3 className="text-xl font-semibold leading-snug text-heading">{step.title}</h3>
            <p className="mt-1 max-w-[60ch] leading-relaxed">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
