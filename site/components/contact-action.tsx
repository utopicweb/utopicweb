"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, X } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";
import { ActionLink } from "@/components/ui/action-link";

type Props = {
  copy: Dictionary["contact"];
  services: { id: string; name: string }[];
  whatsapp?: string;
  email?: string;
};

export function ContactAction({ copy, services, whatsapp, email }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const project = String(data.get("project") ?? "").trim();
    if (!project) {
      setStatus(copy.validation);
      setMessage("");
      return;
    }
    const service = String(data.get("service") ?? "");
    setMessage(formatText(copy.request, { name, service, project }));
    setStatus("");
    requestAnimationFrame(() => output.current?.focus());
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(copy.copied);
    } catch {
      output.current?.focus();
      output.current?.select();
      setStatus(copy.copyFallback);
    }
  }

  return (
    <>
      <button
        type="button"
        className="action-link action-primary contact-start"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {copy.start} <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="quote-dialog" aria-labelledby="quote-title">
        <div className="dialog-bar">
          <h3 id="quote-title">{copy.quote}</h3>
          <button type="button" aria-label={copy.close} onClick={() => dialog.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <form className="quote-form" onSubmit={prepareRequest}>
          <label>{copy.name}<input name="name" autoComplete="name" autoFocus required pattern=".*\S.*" maxLength={100} /></label>
          <label>{copy.service}
            <select name="service" defaultValue="" required>
              <option value="" disabled>{copy.selectService}</option>
              {services.map(({ id, name }) => <option key={id} value={name}>{name}</option>)}
              <option value={copy.undecidedService}>{copy.undecided}</option>
            </select>
          </label>
          <label>{copy.project}<textarea name="project" rows={3} required maxLength={900} /></label>
          <button type="submit" className="action-link action-primary">{copy.prepare} <ArrowUpRight size={18} aria-hidden="true" /></button>
          {!message && status && <p role="status">{status}</p>}
        </form>
        {message && (
          <div className="quote-result">
            {!(email || whatsapp) && <p>{copy.missingChannel}</p>}
            <label>{copy.prepared}<textarea ref={output} rows={4} value={message} readOnly /></label>
            <div className="action-row">
              {whatsapp && <ActionLink href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}>{copy.whatsapp}</ActionLink>}
              {email && <ActionLink href={`mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(message)}`}>{copy.email}</ActionLink>}
              <button type="button" className="action-link action-outline" onClick={copyRequest}>{copy.copy} <Copy size={17} aria-hidden="true" /></button>
            </div>
            <p className="quote-status" role="status">{status}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
