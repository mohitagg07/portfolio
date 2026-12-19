"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { Expand, X } from "lucide-react";

interface Props {
  name: string;
  cover: string;
  alt: string;
  children: ReactNode;
}

export default function ProjectPreview({ name, cover, alt, children }: Props) {
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="project-cover" aria-label={`Enlarge ${name} preview`}
        aria-haspopup="dialog" onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
        <span className="project-screen">{children}</span>
        <span className="expand"><Expand size={18} aria-hidden="true" /></span>
      </button>
      <dialog ref={dialog} className="preview" aria-label={`${name} preview`}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <div className="preview-bar">
            {name}
            <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="preview-art">
            {opened && <Image src={cover} alt={alt} fill quality={85} sizes="(max-width: 1200px) 92vw, 1100px" />}
          </div>
        </div>
      </dialog>
    </>
  );
}
