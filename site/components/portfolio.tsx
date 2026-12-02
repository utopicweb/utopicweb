"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";

const projectAssets = [
  { id: "sp-talentos", width: 1920, height: 959, dateTime: "2026-10" },
  { id: "silva-manutencao", width: 1917, height: 891, dateTime: "2026-06" },
] as const;

const cover = (id: string) => `/projetos/${id}.png`;

export function Portfolio({ copy }: { copy: Dictionary["portfolio"] }) {
  const projects = projectAssets.map((asset) => ({ ...asset, ...copy.projects[asset.id] }));
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <section id="projetos" className="portfolio section-pad" aria-labelledby="portfolio-title">
      <div className="wrap">
        <p className="eyebrow">{copy.label}</p>
        <h2 id="portfolio-title" className="section-title">{copy.title}<br className="wide-break" /> <em>{copy.emphasis}</em></h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <h3>
                <button
                  type="button"
                  className="project"
                  aria-label={formatText(copy.open, { project: project.name })}
                  aria-haspopup="dialog"
                  onClick={() => setSelected(project)}
                >
                  <span className="project-image">
                    <Image src={cover(project.id)} width={project.width} height={project.height} alt="" unoptimized />
                    <span className="project-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
                  </span>
                  <span className="project-label">{project.name}<ArrowUpRight size={22} aria-hidden="true" /></span>
                </button>
              </h3>
              <div className="project-info">
                <p className="project-meta">
                  <span>{project.category}</span>
                  <time dateTime={project.dateTime}>{project.month}</time>
                </p>
                <p className="project-description">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => {
          video.current?.pause();
          setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="project-dialog-inner">
          <div className="dialog-bar">
            <h3 id="project-dialog-title">{selected?.name}</h3>
            <button type="button" aria-label={copy.close} onClick={() => dialog.current?.close()} autoFocus>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          {selected && (
            <video
              ref={video}
              key={selected.id}
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={cover(selected.id)}
              aria-label={formatText(copy.video, { project: selected.name })}
              src={`/projetos/${selected.id}.webm`}
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
