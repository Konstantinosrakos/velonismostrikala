import { MapPin, Menu, Phone } from "lucide-react";
import { CLINIC } from "@/lib/site";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";

type Link = { href: string; label: string; current: boolean };

const contact = "press inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-base font-medium";

export default function MobileNav({ links, specialtiesCount }: { links: Link[]; specialtiesCount: number }) {
  const specialties = links.slice(0, specialtiesCount);
  const rest = links.slice(specialtiesCount);
  return (
    <Sheet>
      <SheetTrigger
        className="press inline-flex h-11 items-center gap-2 rounded-md border border-mist bg-white px-3 text-sm font-medium text-ink hover:bg-mist-soft"
        aria-label="Άνοιγμα μενού"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span>Μενού</span>
      </SheetTrigger>
      <SheetContent side="right" className="w-[86vw] max-w-sm overscroll-contain bg-paper p-0">
        <SheetHeader className="gap-4 border-b border-mist px-6 pt-5 pb-5">
          <SheetTitle className="font-display text-2xl font-normal text-ink">Μενού</SheetTitle>
          <SheetDescription className="sr-only">Πλοήγηση στις σελίδες του ιατρείου</SheetDescription>
          {/* Contact is one tap away from anywhere on the site */}
          <div className="grid grid-cols-2 gap-2">
            <a href={CLINIC.phoneHref} className={`${contact} bg-indigo text-white hover:bg-indigo-deep`}>
              <Phone className="size-4" aria-hidden="true" />
              Κλήση<span className="sr-only"> {CLINIC.phone}</span>
            </a>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener"
              className={`${contact} border border-indigo bg-white text-indigo-deep hover:bg-mist-soft`}
            >
              <MapPin className="size-4" aria-hidden="true" />
              Οδηγίες<span className="sr-only"> στο Google Maps (νέα καρτέλα)</span>
            </a>
          </div>
        </SheetHeader>
        <nav aria-label="Κύρια πλοήγηση" className="overflow-y-auto px-3 pb-8">
          <p className="px-3 pt-5 pb-2 text-sm text-ink-muted">Ειδικότητες</p>
          <ul className="relative ml-3 border-l border-indigo/50">
            {specialties.map((l) => (
              <li key={l.href} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 -left-[5px] size-[9px] -translate-y-1/2 rounded-full ${l.current ? "bg-acupoint" : "border border-indigo bg-paper"}`}
                />
                <a
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  className="block py-3 pl-5 font-display text-xl text-ink hover:text-indigo-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="px-3 pt-6 pb-2 text-sm text-ink-muted">Ιατρείο</p>
          <ul>
            {rest.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded px-3 text-base hover:bg-mist-soft ${l.current ? "font-medium text-indigo-deep" : "text-ink"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
