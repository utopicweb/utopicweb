"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";

type ProjectAsset = {
  id: "way-suplementos" | "sp-talentos" | "silva-manutencao" | "fcsk" | "assistencia-tecnica";
  width: number;
  height: number;
  dateTime?: string;
  tool: "editor" | "wordpress";
  cover?: string;
  video?: string;
  href?: string;
};
const projectAssets: ProjectAsset[] = [
  { id: "way-suplementos", width: 1600, height: 908, dateTime: "2026-12", tool: "editor", cover: "/projetos/way-suplementos.svg", video: "/api/way-video", href: "https://way-suplementos-utopicweb.vercel.app" },
  { id: "sp-talentos", width: 1920, height: 959, dateTime: "2026-10", tool: "editor" },
  { id: "silva-manutencao", width: 1917, height: 891, dateTime: "2026-06", tool: "wordpress" },
  { id: "fcsk", width: 1920, height: 959, tool: "wordpress" },
  { id: "assistencia-tecnica", width: 1280, height: 720, dateTime: "2026-12", tool: "editor", href: "https://carioca-infocel.vercel.app" },
];
const tools = {
  editor: { name: "VS Code", icon: "/projetos/ferramentas/visual-studio-code.webp" },
  wordpress: { name: "WordPress", icon: "/projetos/ferramentas/wordpress.webp" },
};

const cover = (project: ProjectAsset) => project.cover ?? `/projetos/${project.id}.webp`;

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
        <p className="eyebrow" data-text-reveal="copy">{copy.label}</p>
        <h2 id="portfolio-title" className="section-title" data-text-reveal="title">{copy.title}<br className="wide-break" /> <em>{copy.emphasis}</em></h2>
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
                    <Image
                      src={cover(project)}
                      width={project.width}
                      height={project.height}
                      alt=""
                      loading="lazy"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    />
                  </span>
                  <span className="project-label"><span data-text-reveal="copy">{project.name}</span><ArrowUpRight size={22} aria-hidden="true" /></span>
                </button>
              </h3>
              <div className="project-info">
                <p className="project-tool">
                  <Image src={tools[project.tool].icon} alt="" width={18} height={18} loading="lazy" />
                  {tools[project.tool].name}
                </p>
                <p className="project-meta">
                  <span>{project.category}</span>
                  {project.dateTime && "month" in project && <time dateTime={project.dateTime}>{project.month}</time>}
                </p>
                <p className="project-description" data-text-reveal="copy" data-text-delay="60">{project.description}</p>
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
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster={cover(selected)}
              aria-label={formatText(copy.video, { project: selected.name })}
              src={selected.video ?? `/projetos/${selected.id}.webm`}
            />
          )}
          {selected?.href && (
            <p style={{ padding: "0 1rem 1rem" }}>
              <a href={selected.href} target="_blank" rel="noreferrer">{copy.visit} <ArrowUpRight size={16} aria-hidden="true" style={{ verticalAlign: "-2px" }} /></a>
            </p>
          )}
        </div>
      </dialog>
    </section>
  );
}
