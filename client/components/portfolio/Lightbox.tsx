import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Work } from "@/data/work";

export type Opened = { items: Work[]; index: number } | null;

const control =
  "grid size-12 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 active:bg-white/40";

export const Lightbox = ({
  opened,
  setOpened,
}: {
  opened: Opened;
  setOpened: (o: Opened) => void;
}) => {
  const opener = useRef<Element | null>(null);
  // Keep the last piece around so closing can fade out.
  const last = useRef(opened);
  if (opened) last.current = opened;
  const shown = opened ?? last.current;
  const work = shown?.items[shown.index];
  const step = (by: number) => {
    if (!opened) return;
    const { items, index } = opened;
    setOpened({ items, index: (index + by + items.length) % items.length });
  };

  return (
    <Dialog.Root
      open={!!opened}
      onOpenChange={(open) => !open && setOpened(null)}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 duration-300 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        {work && (
          <Dialog.Content
            aria-describedby={undefined}
            onOpenAutoFocus={() => (opener.current = document.activeElement)}
            onCloseAutoFocus={() =>
              (opener.current as HTMLElement)?.focus({ preventScroll: true })
            }
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            onClick={(e) => e.target === e.currentTarget && setOpened(null)}
            className="fixed inset-0 z-50 flex duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 flex-col items-center justify-center gap-5 p-4 text-white outline-none sm:p-8"
          >
            <img
              key={work.src}
              src={work.src}
              alt={work.title}
              width={work.width}
              height={work.height}
              className="animate-in fade-in-0 zoom-in-95 duration-300 h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-xl bg-white/10 object-contain"
            />
            <div className="flex w-full max-w-xl items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous piece"
                className={control}
              >
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <div className="text-center" aria-live="polite">
                <Dialog.Title className="text-base font-medium tracking-normal">
                  {work.title}
                </Dialog.Title>
                <p className="mt-1 text-sm text-white/75">
                  {shown.index + 1} of {shown.items.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next piece"
                className={control}
              >
                <ChevronRight aria-hidden className="size-6" />
              </button>
            </div>
            <Dialog.Close
              aria-label="Close"
              className={`${control} absolute right-4 top-4`}
            >
              <X aria-hidden className="size-6" />
            </Dialog.Close>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
};
