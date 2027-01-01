import type { ComponentProps, ReactNode } from 'react';

const control =
  'block h-12 w-full rounded-md border border-input bg-white px-3.5 text-base text-heading placeholder:text-[#7D728F]';

function Wrap({ id, label, optional, hint, children }: { id: string; label: string; optional?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-heading">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">{hint}</p>}
    </div>
  );
}

type Extra = { id: string; label: string; hint?: string };

export function TextField({ id, label, hint, required, ...props }: Extra & ComponentProps<'input'>) {
  return (
    <Wrap id={id} label={label} optional={!required} hint={hint}>
      <input id={id} name={id} required={required} aria-describedby={hint ? `${id}-hint` : undefined} className={control} {...props} />
    </Wrap>
  );
}

export function SelectField({ id, label, hint, required, options, ...props }: Extra & ComponentProps<'select'> & { options: readonly (string | { value: string; label: string })[] }) {
  return (
    <Wrap id={id} label={label} optional={!required} hint={hint}>
      <select id={id} name={id} required={required} defaultValue="" className={control} {...props}>
        <option value="" disabled>
          Select
        </option>
        {options.map((o) => {
          const { value, label: text } = typeof o === 'string' ? { value: o, label: o } : o;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </Wrap>
  );
}

export function TextArea({ id, label, hint, required, ...props }: Extra & ComponentProps<'textarea'>) {
  return (
    <Wrap id={id} label={label} optional={!required} hint={hint}>
      <textarea id={id} name={id} required={required} rows={6} className={`${control} h-auto py-3`} {...props} />
    </Wrap>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-md border border-destructive bg-[#FFF4EE] px-4 py-3 font-medium text-[#9A3412]">
      {children}
    </p>
  );
}
