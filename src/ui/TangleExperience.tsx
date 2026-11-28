// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useRef, useState, type PointerEvent } from "react";
import { getQuizForNode } from "../assessment";
import { createCertificateDetails } from "../certificate";
import type { Graph } from "../graph";
import { createFocusRelations } from "../presentation";
import { CertificatePanel } from "./CertificatePanel";
import { ContentPanel } from "./ContentPanel";
import { ExperienceHeader } from "./ExperienceHeader";
import { KnowledgeNetwork } from "./KnowledgeNetwork";
import { NavigationLegend } from "./NavigationLegend";
import { OrganicNavigation } from "./OrganicNavigation";
import { useAssessmentProgress } from "./hooks/useAssessmentProgress";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { useTangleNavigation, type OrganicStage } from "./hooks/useTangleNavigation";

const organicStageLabels: Readonly<Record<OrganicStage, string>> = {
  overview: "Visão geral",
  concepts: "Um tema",
  relations: "Relações",
  "deep-dive": "Aprofundar",
};

interface TangleExperienceProps {
  readonly graph: Graph;
  readonly contentByNodeId: Readonly<Record<string, string>>;
}

function handlePointerMove(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--look-x", `${x * -9}px`);
  event.currentTarget.style.setProperty("--look-y", `${y * -7}px`);
}

export function TangleExperience({ graph, contentByNodeId }: TangleExperienceProps) {
  const navigation = useTangleNavigation(graph);
  const { state, focusedNode } = navigation;
  const assessment = useAssessmentProgress(state.clusters);

  // Motion follows the system preference until the participant chooses.
  // Server rendering and hydration start without motion.
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const motionEnabled = motionChoice ?? !prefersReducedMotion;
  const compactLayout = useMediaQuery("(max-width: 850px)", false);

  const [showCertificate, setShowCertificate] = useState(false);
  const certificateTriggerRef = useRef<HTMLButtonElement | null>(null);

  const focusedQuiz = focusedNode ? getQuizForNode(focusedNode.id) : null;

  function closeCertificate() {
    setShowCertificate(false);
    requestAnimationFrame(() => certificateTriggerRef.current?.focus());
  }

  function resetProgress() {
    const confirmed = window.confirm(
      "Quer reiniciar todo o progresso local? Leituras e resultados dos quizzes deste browser serão apagados.",
    );
    if (!confirmed) return;
    assessment.reset();
    setShowCertificate(false);
  }

  return (
    <main
      className={`experience ${focusedNode ? "has-focus" : ""} ${navigation.level === 2 ? "has-expanded-network" : ""} ${motionEnabled ? "motion-on" : "motion-off"}`}
      onPointerMove={handlePointerMove}
    >
      <ExperienceHeader
        motionEnabled={motionEnabled}
        onMotionToggle={() => setMotionChoice(!motionEnabled)}
        stageLabel={organicStageLabels[navigation.organicStage]}
        conceptCount={state.nodes.length}
        certificateRef={certificateTriggerRef}
        certificateEligible={assessment.isCertificateEligible}
        approvedCount={assessment.approvedCount}
        requiredCount={assessment.requiredQuizNodeIds.length}
        onCertificateOpen={() => setShowCertificate(true)}
        showProgressReset={assessment.hasProgress}
        onProgressReset={resetProgress}
      />

      <NavigationLegend
        clusters={state.clusters}
        activeClusterId={navigation.activeClusterId}
        level={navigation.level}
        assessmentByClusterId={assessment.byClusterId}
        onCoreSelect={navigation.revealCore}
        onClusterSelect={navigation.revealCluster}
      />

      <KnowledgeNetwork
        nodes={state.nodes}
        clusters={state.clusters}
        connections={state.connections}
        level={navigation.level}
        activeClusterId={navigation.activeClusterId}
        assessmentByNodeId={assessment.byNodeId}
        assessmentByClusterId={assessment.byClusterId}
        onCoreFocus={navigation.revealClusters}
        onClusterFocus={navigation.revealCluster}
        onFocus={navigation.focusNode}
        compact={compactLayout}
        motionEnabled={motionEnabled}
      />

      <div className="journey-controls" aria-label="Percurso de exploração">
        <button
          type="button"
          className={state.journey?.id === "core-narrative" ? "active" : ""}
          onClick={() => navigation.startJourney("core-narrative")}
        >
          Percurso guiado
        </button>
        <button
          type="button"
          className={state.journey?.id === "free-exploration" ? "active" : ""}
          onClick={() => navigation.startJourney("free-exploration")}
        >
          Exploração livre
        </button>
      </div>

      <div className="experience-guidance" aria-live="polite">
        <span className="guidance-mark" aria-hidden="true" />
        <span>{navigation.journeyNotice ?? (focusedNode ? "Relações em foco" : "Selecione um nó para explorar")}</span>
        <span className="guidance-detail">{state.nodes.length} conceitos ligados</span>
      </div>

      <OrganicNavigation
        activeStage={navigation.organicStage}
        activeClusterName={navigation.activeClusterName}
        interconnectionsProgress={assessment.byClusterId.interligacoes}
        onOverview={navigation.revealClusters}
        onConcepts={navigation.revealConcepts}
        onRelations={navigation.exploreInterconnections}
        onDeepDive={navigation.deepenExploration}
      />

      {focusedNode ? (
        <ContentPanel
          node={focusedNode}
          markdown={contentByNodeId[focusedNode.id] ?? ""}
          quiz={focusedQuiz}
          assessmentProgress={focusedQuiz ? assessment.session.getProgress(focusedQuiz.nodeId) : null}
          onQuizSubmit={(answers) => assessment.submit(focusedQuiz!, answers)}
          relations={createFocusRelations(state)}
          onRelationSelect={(nodeId) => navigation.focusNode(nodeId)}
          onClose={navigation.closeFocusedNode}
          onComplete={() => {
            assessment.markRead(focusedNode.id);
            navigation.completeFocusedNode();
          }}
        />
      ) : null}

      {showCertificate ? (
        <CertificatePanel
          onClose={closeCertificate}
          detailsFor={(participantName) =>
            createCertificateDetails(assessment.session, assessment.requiredQuizNodeIds, participantName)}
        />
      ) : null}
    </main>
  );
}
