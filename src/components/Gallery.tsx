import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";

/** One rendition from Astro's getImage(), computed in the .astro page. */
export type Rendition = { src: string; srcset: string; width: number; height: number };
export type GalleryPhoto = { thumb: Rendition; full: Rendition; alt: string; caption: string };

type Props = {
  photos: GalleryPhoto[];
  /** `sizes` for the thumbnails in the grid. */
  thumbSizes?: string;
};

const ctrl =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white press hover:bg-white/10 disabled:opacity-40";

/** Consecutive photos with the same caption form one room. */
function groupByCaption(photos: GalleryPhoto[]) {
  const groups: { caption: string; items: { photo: GalleryPhoto; index: number }[] }[] = [];
  photos.forEach((photo, index) => {
    const last = groups.at(-1);
    if (last && last.caption === photo.caption) last.items.push({ photo, index });
    else groups.push({ caption: photo.caption, items: [{ photo, index }] });
  });
  return groups;
}

export default function Gallery({ photos, thumbSizes = "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" }: Props) {
  const [open, setOpen] = React.useState(false);
  const [start, setStart] = React.useState(0);
  const [current, setCurrent] = React.useState(0);
  const [api, setApi] = React.useState<CarouselApi>();
  const thumbs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const groups = React.useMemo(() => groupByCaption(photos), [photos]);

  const reduceMotion = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const openAt = (i: number) => {
    setStart(i);
    setCurrent(i);
    setOpen(true);
  };

  const prev = () => api?.scrollPrev(reduceMotion);
  const next = () => api?.scrollNext(reduceMotion);

  const onKeyDownCapture = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "ArrowLeft") prev();
      else next();
    }
  };

  const photo = photos[current];

  return (
    <>
      <div className="space-y-14">
        {groups.map((g) => (
          <section
            key={g.caption + g.items[0].index}
            aria-labelledby={`room-${g.items[0].index}`}
            className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10"
          >
            <h2 id={`room-${g.items[0].index}`} className="font-display text-3xl text-ink">
              {g.caption}
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2">
              {g.items.map(({ photo: p, index }) => (
                <li key={index}>
                  <button
                    type="button"
                    ref={(el) => {
                      thumbs.current[index] = el;
                    }}
                    onClick={() => openAt(index)}
                    aria-haspopup="dialog"
                    className="group block w-full cursor-zoom-in overflow-hidden rounded-md bg-mist-soft"
                  >
                    <img
                      src={p.thumb.src}
                      srcSet={p.thumb.srcset}
                      sizes={thumbSizes}
                      width={p.thumb.width}
                      height={p.thumb.height}
                      alt={p.alt}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                    <span className="sr-only">: άνοιγμα σε μεγέθυνση</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          onKeyDownCapture={onKeyDownCapture}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            thumbs.current[current]?.focus();
          }}
          className="top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-ink p-0 text-white ring-0 sm:max-w-none motion-reduce:animate-none"
        >
          <DialogTitle className="sr-only">Φωτογραφίες του ιατρείου</DialogTitle>
          <DialogDescription className="sr-only">
            Χρησιμοποιήστε τα βέλη του πληκτρολογίου για να αλλάξετε φωτογραφία και το Esc για να κλείσετε.
          </DialogDescription>

          <div className="flex items-center justify-between gap-4 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
            <p className="text-sm text-white/80 tabular-nums" aria-hidden="true">
              {current + 1} / {photos.length}
            </p>
            <button type="button" onClick={() => setOpen(false)} className={ctrl} aria-label="Κλείσιμο">
              <XIcon className="size-5" aria-hidden="true" />
            </button>
          </div>

          <Carousel
            setApi={setApi}
            opts={{ startIndex: start, loop: true }}
            aria-label="Φωτογραφίες του ιατρείου"
            className="min-h-0 flex-1"
          >
            <CarouselContent className="h-full">
              {photos.map((p, i) => (
                <CarouselItem
                  key={i}
                  aria-label={`${i + 1} από ${photos.length}`}
                  className="flex h-[calc(100dvh-9.5rem)] items-center justify-center px-2 sm:px-16"
                >
                  <img
                    src={p.full.src}
                    srcSet={p.full.srcset}
                    sizes="100vw"
                    width={p.full.width}
                    height={p.full.height}
                    alt={p.alt}
                    loading={Math.abs(i - start) <= 1 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto max-h-full w-auto max-w-full rounded-sm object-contain"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center gap-3 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={prev} className={ctrl} aria-label="Προηγούμενη φωτογραφία">
              <ChevronLeftIcon className="size-5" aria-hidden="true" />
            </button>
            <p className="min-w-0 flex-1 text-center text-white" aria-live="polite">
              {photo?.caption}
              <span className="sr-only">
                , φωτογραφία {current + 1} από {photos.length}
              </span>
            </p>
            <button type="button" onClick={next} className={ctrl} aria-label="Επόμενη φωτογραφία">
              <ChevronRightIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
