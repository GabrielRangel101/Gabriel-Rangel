"use client";

import { useEffect, useRef, useState } from "react";

// Vídeo de demonstração: o arquivo só é montado perto da tela, e mesmo montado não carrega nada antes do play
// (preload="none", com o diagrama como poster). Sem autoplay e sem áudio.
export function LazyVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className="aspect-video overflow-hidden rounded-xl border border-line-soft bg-surface-1"
    >
      {near && (
        <video
          controls
          preload="none"
          playsInline
          poster={poster}
          aria-label={label}
          className="size-full bg-black"
        >
          <source src={src} type="video/mp4" />
          Seu navegador não reproduz este vídeo.{" "}
          <a href={src} className="underline">
            Baixar o vídeo
          </a>
          .
        </video>
      )}
    </div>
  );
}
