// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useEffect, useRef, useState } from "react";
import type { CertificateDetails } from "../certificate";
import { trapFocus } from "./focus";

interface CertificatePanelProps { readonly detailsFor: (participantName: string) => CertificateDetails; readonly onClose: () => void; }

// jsPDF's built-in fonts use the Windows-1252 encoding: Portuguese accents
// work, but letters outside it (e.g. "Ł", "ő") would print as garbage.
const windows1252Extras = new Set(Array.from("€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ"));

const letterFallbacks: Readonly<Record<string, string>> = { Ł: "L", ł: "l", Đ: "D", đ: "d", ı: "i", Ø: "Ø" };

function isPdfSafe(character: string) {
  const code = character.codePointAt(0)!;
  return (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || windows1252Extras.has(character);
}

function toPdfText(value: string) {
  return Array.from(value.normalize("NFC")).map((character) => {
    if (isPdfSafe(character)) return character;
    const mapped = letterFallbacks[character];
    if (mapped) return mapped;
    const base = character.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return Array.from(base).every(isPdfSafe) ? base : "?";
  }).join("");
}

async function downloadCertificate(details: CertificateDetails) {
  // jsPDF (and html2canvas, which it bundles) is only needed at the end of the
  // course, so it is loaded on demand instead of with the page.
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const date = new Intl.DateTimeFormat("pt-PT", { dateStyle: "long" }).format(details.issuedAt);
  pdf.setFillColor(3, 17, 32); pdf.rect(0, 0, 297, 210, "F");
  pdf.setDrawColor(76, 225, 239); pdf.setLineWidth(1.3); pdf.rect(12, 12, 273, 186);
  pdf.setTextColor(103, 235, 244); pdf.setFontSize(13); pdf.text("TANGLE · TUDO ESTÁ LIGADO", 148.5, 43, { align: "center" });
  pdf.setTextColor(238, 253, 255); pdf.setFontSize(30); pdf.text("Certificado Pedagógico", 148.5, 66, { align: "center" });
  pdf.setTextColor(161, 194, 202); pdf.setFontSize(12); pdf.text("Certifica-se que", 148.5, 88, { align: "center" });
  pdf.setTextColor(255, 255, 255); pdf.setFontSize(25); pdf.text(toPdfText(details.participantName), 148.5, 106, { align: "center", maxWidth: 230 });
  pdf.setTextColor(161, 194, 202); pdf.setFontSize(12); pdf.text(`concluiu os ${details.completedQuizCount} quizzes da formação TANGLE`, 148.5, 126, { align: "center" }); pdf.text(`com média final de ${details.overallScore.toFixed(1).replace(".", ",")} valores em 10.`, 148.5, 135, { align: "center" });
  pdf.setTextColor(103, 235, 244); pdf.setFontSize(10); pdf.text(`Emitido em ${date}`, 148.5, 169, { align: "center" });
  pdf.setTextColor(110, 145, 153); pdf.setFontSize(8); pdf.text("Certificado pedagógico emitido localmente · não verificável externamente", 148.5, 184, { align: "center" });
  const safeName = details.participantName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();
  pdf.save(`certificado-tangle-${safeName}.pdf`);
}

export function CertificatePanel({ detailsFor, onClose }: CertificatePanelProps) {
  const [participantName, setParticipantName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeButtonRef.current?.focus(), []);
  const [isIssuing, setIsIssuing] = useState(false);
  async function issue() {
    setIsIssuing(true);
    try {
      await downloadCertificate(detailsFor(participantName));
      setError(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Não foi possível emitir o certificado.");
    } finally {
      setIsIssuing(false);
    }
  }
  return <aside className="certificate-panel" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); onClose(); return; } trapFocus(event, event.currentTarget); }}>
    <div className="panel-topline"><span className="eyebrow">Formação concluída</span><button ref={closeButtonRef} className="icon-button" type="button" onClick={onClose}><span aria-hidden="true">×</span><span className="sr-only">Fechar certificado</span></button></div>
    <div className="certificate-mark" aria-hidden="true">✦</div><h2 id="certificate-title">O seu certificado está pronto</h2><p>Concluiu todos os quizzes. Indique o nome que deve constar no certificado pedagógico.</p>
    <label className="certificate-name">Nome do participante<input value={participantName} onChange={(event) => setParticipantName(event.target.value)} placeholder="O seu nome completo" autoComplete="name" /></label>
    {error ? <p className="certificate-error" role="alert">{error}</p> : null}<button className="complete-button" type="button" onClick={issue} disabled={isIssuing}>{isIssuing ? "A preparar o PDF…" : <>Descarregar certificado PDF <span aria-hidden="true">↓</span></>}</button><small>Este certificado é pedagógico, local e não verificável externamente.</small>
  </aside>;
}
