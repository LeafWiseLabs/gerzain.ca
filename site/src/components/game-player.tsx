"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";

// The game is a 13 MB self-contained HTML file. Nothing of it is requested
// until the visitor presses play, so the page itself stays light.
//
// The frame is same-origin on purpose. A sandbox without allow-same-origin
// gives it an opaque origin, and Chrome then leaves the game's AudioContext
// suspended after the Enter that starts it (checked with puppeteer: running at
// top level and same-origin, suspended when opaque). The file makes no network
// requests; what players type stays in this browser's storage.
// The keypress that starts the game lands inside the frame, which is what lets
// it switch its sound on; focusing the frame on load sends the keys there.
export function GamePlayer({ src, copy }: { src: string; copy: Project["play"] }) {
  const [open, setOpen] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) frameRef.current?.focus();
  }, [open]);

  const focusGame = () => {
    frameRef.current?.focus();
    frameRef.current?.contentWindow?.focus();
  };

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => playRef.current?.focus());
  };

  if (!open) {
    return (
      <div className="card p-6">
        <button ref={playRef} type="button" className="btn btn--solid" onClick={() => setOpen(true)}>
          {copy.button}
        </button>
        <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{copy.note}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-hidden rounded-[14px] border border-line-soft bg-black">
        <iframe
          ref={frameRef}
          src={src}
          title={copy.frameTitle}
          allow="autoplay; fullscreen"
          onLoad={focusGame}
          className="block aspect-video w-full"
        />
      </div>
      <p className="mt-3 text-[13.5px] text-muted">{copy.keys}</p>
      <p className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => void frameRef.current?.requestFullscreen?.().then(focusGame).catch(() => undefined)}
        >
          {copy.fullscreen}
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={close}>
          {copy.close}
        </button>
      </p>
    </div>
  );
}
