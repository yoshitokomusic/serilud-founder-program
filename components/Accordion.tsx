import type { TextSection } from "@/lib/site";

type AccordionProps = {
  sections: TextSection[];
  defaultOpenFirst?: boolean;
};

export function Accordion({
  sections,
  defaultOpenFirst = false,
}: AccordionProps) {
  return (
    <div className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white/90">
      {sections.map((section, index) => (
        <details
          key={section.title}
          className="group"
          open={defaultOpenFirst && index === 0}
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-bone/70">
            <span className="text-base font-semibold text-ink sm:text-lg">{section.title}</span>
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-xl leading-none text-ink transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="px-5 pb-6 text-sm leading-7 text-graphite/85 sm:text-base">
            {section.body ? <p className="whitespace-pre-line">{section.body}</p> : null}
            {section.items ? (
              <ul className="mt-3 space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
