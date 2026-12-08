import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

type Link = { href: string; label: string; current: boolean };

const item =
  "inline-flex h-10 items-center whitespace-nowrap rounded px-2.5 text-[0.94rem] text-ink transition-colors hover:bg-mist-soft hover:text-indigo-deep";
const current = "font-medium text-indigo-deep underline decoration-acupoint decoration-2 underline-offset-[0.45em]";

/** Desktop nav: specialties + key pages inline, the rest under "Περισσότερα" (shadcn NavigationMenu). */
export default function DesktopNav({ primary, more, dividerAfter }: { primary: Link[]; more: Link[]; dividerAfter: number }) {
  const moreActive = more.some((l) => l.current);
  return (
    <NavigationMenu viewport={false} aria-label="Κύρια πλοήγηση">
      <NavigationMenuList className="gap-0.5">
        {primary.map((l, i) => (
          <NavigationMenuItem key={l.href} className={i === dividerAfter ? "ml-2 border-l border-mist pl-2" : undefined}>
            <NavigationMenuLink
              href={l.href}
              aria-current={l.current ? "page" : undefined}
              className={`${item} ${l.current ? current : ""}`}
            >
              {l.label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={`h-10 bg-transparent px-2.5 text-[0.94rem] font-normal text-ink hover:bg-mist-soft hover:text-indigo-deep data-[state=open]:bg-mist-soft ${moreActive ? current : ""}`}
          >
            Περισσότερα
          </NavigationMenuTrigger>
          <NavigationMenuContent className="right-0 left-auto origin-top-right">
            <ul className="w-56 p-1">
              {more.map((l) => (
                <li key={l.href}>
                  <NavigationMenuLink
                    href={l.href}
                    aria-current={l.current ? "page" : undefined}
                    className={`block rounded px-3 py-2.5 text-[0.95rem] text-ink hover:bg-mist-soft ${l.current ? "font-medium text-indigo-deep" : ""}`}
                  >
                    {l.label}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
