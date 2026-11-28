// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import type { Ref } from "react";
import logoDavid from "../../docs/assets/logo_david.png";

interface ExperienceHeaderProps {
  readonly motionEnabled: boolean;
  readonly onMotionToggle: () => void;
  readonly stageLabel: string;
  readonly conceptCount: number;
  readonly certificateRef: Ref<HTMLButtonElement>;
  readonly certificateEligible: boolean;
  readonly approvedCount: number;
  readonly requiredCount: number;
  readonly onCertificateOpen: () => void;
  readonly showProgressReset: boolean;
  readonly onProgressReset: () => void;
}

export function ExperienceHeader({
  motionEnabled,
  onMotionToggle,
  stageLabel,
  conceptCount,
  certificateRef,
  certificateEligible,
  approvedCount,
  requiredCount,
  onCertificateOpen,
  showProgressReset,
  onProgressReset,
}: ExperienceHeaderProps) {
  return (
    <header className="experience-header">
      <div className="brand">
        {/* The site is a static export: the logo is already sized and served as is. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="brand-logo"
          src={logoDavid.src}
          width={logoDavid.width}
          height={logoDavid.height}
          alt="David Morato"
        />
      </div>
      <div className="header-tools">
        <button
          type="button"
          className="motion-control"
          aria-pressed={motionEnabled}
          onClick={onMotionToggle}
        >
          <span className="motion-control-dot" aria-hidden="true" />
          Movimento<span className="control-state"> {motionEnabled ? "ativo" : "pausado"}</span>
        </button>
        <div className="experience-status" aria-live="polite">
          <span className="status-pulse" />
          <span>{stageLabel}</span>
          <span className="status-separator">/</span>
          <span>{conceptCount} conceitos</span>
        </div>
        <button
          ref={certificateRef}
          className="certificate-control"
          type="button"
          disabled={!certificateEligible}
          onClick={onCertificateOpen}
        >
          {certificateEligible ? "Emitir certificado" : `Certificado ${approvedCount}/${requiredCount}`}
        </button>
        {showProgressReset ? (
          <button
            className="progress-reset-control"
            type="button"
            aria-label="Reiniciar progresso"
            title="Reiniciar progresso"
            onClick={onProgressReset}
          >
            <span className="control-icon" aria-hidden="true">↺</span>
            <span className="control-label">Reiniciar progresso</span>
          </button>
        ) : null}
      </div>
    </header>
  );
}
