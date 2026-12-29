"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  title: string;
  phone?: boolean;
};

export default function ProjectShot({ src, alt, title, phone = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const fitted = phone ? "min(94vw, 36dvh)" : "min(94vw, 130dvh, 1200px)";
  const enlarged = phone ? "max(94vw, 540px)" : "max(125vw, 1100px)";
  const frame = phone
    ? "aspect-[13/27] rounded-[12%/6%] bg-white shadow-xl ring-[4px] ring-[#322119] sm:ring-[6px]"
    : "aspect-video rounded-[14px] shadow-lg ring-1 ring-black/5";

  return (
    <>
      <button
        type="button"
        aria-label={`Enlarge ${title} screenshot`}
        aria-haspopup="dialog"
        className={`group/shot relative block w-full cursor-zoom-in overflow-hidden outline-offset-4 ${frame}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} alt={alt} fill unoptimized className="object-cover" />
        {!phone && (
          <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-black/75 text-white shadow-sm motion-safe:transition-transform group-hover/shot:scale-110">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
              <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
            </svg>
          </span>
        )}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setZoom(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto w-fit max-w-[96vw] overflow-hidden rounded-2xl bg-tile text-ink shadow-2xl backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-1 text-sm">
          <strong>{title}</strong>
          <button type="button" className="min-h-11 px-2 font-semibold underline underline-offset-4" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <div className="max-h-[75dvh] overflow-auto overscroll-contain">
          <button
            type="button"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
            style={{ width: zoom ? enlarged : fitted }}
            className={`relative block ${phone ? "aspect-[13/27]" : "aspect-video"} ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          >
            <Image src={src} alt={alt} fill unoptimized className="object-contain" />
          </button>
        </div>
      </dialog>
    </>
  );
}
