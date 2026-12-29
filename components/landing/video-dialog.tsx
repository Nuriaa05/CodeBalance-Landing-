"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export type ProjectVideo = { title: string; videoId: string };

export function VideoDialog({ video, onClose }: { video: ProjectVideo | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !video) return;

    const previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      dialog.close();
    };
  }, [video]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={video ? `Video de ${video.title}` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[min(94vw,64rem)] overflow-hidden rounded-3xl bg-white p-0 text-tinta backdrop:bg-tinta/75 backdrop:backdrop-blur-sm"
    >
      {video && (
        <div className="aparece">
          <div className="flex items-center justify-between gap-4 py-3 pl-6 pr-3">
            <p className="font-[640]">{video.title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar video"
              className="pesa pesa-clara pesa-boton grid h-11 w-11 place-items-center pb-1"
            >
              <X className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
            </button>
          </div>
          <div className="aspect-video bg-tinta">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
