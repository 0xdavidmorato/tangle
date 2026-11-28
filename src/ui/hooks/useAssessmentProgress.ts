// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useSyncExternalStore } from "react";
import {
  AssessmentSession,
  tangleQuizzes,
  type AssessmentProgressSummary,
  type NodeAssessmentProgress,
  type NodeQuiz,
  type QuizAnswer,
  type QuizResult,
} from "../../assessment";
import {
  clearAssessmentSession,
  loadAssessmentSession,
  saveAssessmentSession,
} from "../../infrastructure/assessment";
import type { PresentationCluster } from "../../presentation";

/**
 * The browser's assessment progress as an external store: React reads an
 * immutable snapshot and every change produces a new one. The server (and
 * hydration) always see an empty session.
 */
interface AssessmentSnapshot {
  readonly session: AssessmentSession;
}

const serverSnapshot: AssessmentSnapshot = { session: new AssessmentSession() };
let clientSnapshot: AssessmentSnapshot | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): AssessmentSnapshot {
  clientSnapshot ??= { session: loadAssessmentSession() };
  return clientSnapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(session: AssessmentSession) {
  clientSnapshot = { session };
  listeners.forEach((listener) => listener());
}

function change<T>(update: (session: AssessmentSession) => T): T {
  const session = getSnapshot().session;
  const result = update(session);
  saveAssessmentSession(session);
  publish(session);
  return result;
}

const requiredQuizNodeIds: readonly string[] = tangleQuizzes.map((quiz) => quiz.nodeId);

export function useAssessmentProgress(clusters: readonly PresentationCluster[]) {
  const { session } = useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);

  const byNodeId: Readonly<Record<string, NodeAssessmentProgress>> = Object.fromEntries(
    requiredQuizNodeIds.map((nodeId) => [nodeId, session.getProgress(nodeId)]),
  );
  const byClusterId: Readonly<Record<string, AssessmentProgressSummary>> = Object.fromEntries(
    clusters.map((cluster) => [
      cluster.id,
      session.summarize(cluster.nodeIds.filter((nodeId) => requiredQuizNodeIds.includes(nodeId))),
    ]),
  );

  return {
    session,
    requiredQuizNodeIds,
    byNodeId,
    byClusterId,
    approvedCount: Object.values(byNodeId).filter((progress) => progress.isPassed).length,
    isCertificateEligible: session.isCertificateEligible(requiredQuizNodeIds),
    hasProgress: Object.values(byNodeId).some(
      (progress) => progress.isRead || progress.attempts.length > 0,
    ),
    markRead: (nodeId: string) => change((current) => current.markContentRead(nodeId)),
    submit: (quiz: NodeQuiz, answers: readonly QuizAnswer[]): QuizResult =>
      change((current) => current.submit(quiz, answers)),
    reset: () => {
      clearAssessmentSession();
      publish(new AssessmentSession());
    },
  };
}
