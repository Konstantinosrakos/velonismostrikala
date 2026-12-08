import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export type ConditionGroup = {
  title: string;
  items: string[];
  /** Optional sentence shown above the list. */
  intro?: string;
};

/**
 * Conditions grouped by body system (acupuncture hub).
 * Every panel is force-mounted, so all the condition names stay in the
 * server-rendered HTML for search engines. Closed panels are display:none only
 * until hydration; after that they collapse to height 0 (see global.css), so
 * the closing animation can play.
 */
export default function ConditionsAccordion({ groups }: { groups: ConditionGroup[] }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <Accordion
      type="multiple"
      data-hydrated={hydrated ? "" : undefined}
      className="mt-6 rounded-lg border border-mist bg-white"
    >
      {groups.map((g, i) => (
        <AccordionItem key={g.title} value={`group-${i}`} className="border-mist px-4 sm:px-5 [&_h3]:mt-0">
          <AccordionTrigger className="min-h-14 items-center gap-3 py-3 font-display text-[1.3rem] leading-snug font-normal text-ink transition-colors hover:text-indigo-deep hover:no-underline focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acupoint focus-visible:outline-solid **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-indigo">
            {g.title}
          </AccordionTrigger>
          <AccordionContent forceMount className="pb-5 text-[1.0625rem] leading-relaxed text-ink">
            {g.intro && <p className="mb-3 text-ink-muted">{g.intro}</p>}
            <ul className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2 [&>li]:break-words [&>li+li]:mt-0">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
