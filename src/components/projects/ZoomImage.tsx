"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useRef } from "react";
import { CloseIcon } from "@/components/ui/icons";

// Imagem clicável: o botão abre um <dialog> modal com a imagem grande, rolável. Esc, o botão e o clique no fundo fecham;
// o foco volta para o botão sozinho (comportamento nativo do <dialog>).
export function ZoomImage({
  image,
  alt,
  openLabel = "Ampliar a imagem",
}: {
  image: StaticImageData;
  alt: string;
  openLabel?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={openLabel}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line-soft bg-surface-1 text-left"
      >
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1280px) 1180px, 100vw"
          placeholder="blur"
          className="h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="text-caption absolute bottom-3 right-3 rounded-full border border-line-soft bg-canvas/80 px-3 py-1 text-ink backdrop-blur-md transition-colors duration-300 group-hover:border-primary/45"
        >
          Clique para ampliar
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(96vw,1600px)] max-w-none rounded-xl border border-line-soft bg-canvas p-0 text-ink backdrop:bg-black/75"
      >
        <div className="flex max-h-[94vh] flex-col">
          <div className="flex justify-end p-2">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="touch-target text-button inline-flex items-center gap-2 rounded-md px-3 text-ink-muted hover:bg-surface-1 hover:text-ink"
            >
              <CloseIcon />
              Fechar
            </button>
          </div>
          <div className="overflow-auto px-2 pb-2">
            <Image
              src={image}
              alt={alt}
              sizes="100vw"
              quality={90}
              className="h-auto w-full min-w-[900px] rounded-md"
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
