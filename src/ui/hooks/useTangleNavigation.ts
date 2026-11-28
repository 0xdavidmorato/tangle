// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useRef, useState } from "react";
import { TangleEngine, type EngineEvent } from "../../engine";
import type { Graph } from "../../graph";
import {
  createPresentationState,
  type PresentationState,
} from "../../presentation";

export type OrganicStage = "overview" | "concepts" | "relations" | "deep-dive";
export type NetworkLevel = 0 | 1 | 2;
type FocusReturnTarget = HTMLElement | SVGElement;

const INTERCONNECTIONS = "interligacoes";

/**
 * Owns the session Engine and the visual navigation around it: which level of
 * the network is open, the active pillar and the organic stage. Every change
 * of knowledge state goes through the Engine; the rest is presentation.
 */
export function useTangleNavigation(graph: Graph) {
  const [engine] = useState(() => new TangleEngine(graph));
  const [state, setState] = useState<PresentationState>(() => createPresentationState(engine));
  const [level, setLevel] = useState<NetworkLevel>(0);
  const [activeClusterId, setActiveClusterId] = useState<string | null>(null);
  const [organicStage, setOrganicStage] = useState<OrganicStage>("overview");
  const [journeyNotice, setJourneyNotice] = useState<string | null>(null);
  const contentTriggerRef = useRef<FocusReturnTarget | null>(null);

  const focusedNode = state.nodes.find((node) => node.emphasis === "primary") ?? null;

  function refresh() {
    setState(createPresentationState(engine));
  }

  function dispatch(event: EngineEvent) {
    engine.dispatch(event);
    refresh();
  }

  function show(nextLevel: NetworkLevel, clusterId: string | null, stage: OrganicStage) {
    setLevel(nextLevel);
    setActiveClusterId(clusterId);
    setOrganicStage(stage);
  }

  function revealCore() {
    dispatch("blur");
    show(0, null, "overview");
  }

  function revealClusters() {
    dispatch("blur");
    show(1, null, "overview");
  }

  function focusNode(nodeId: string, trigger?: FocusReturnTarget) {
    if (trigger) {
      contentTriggerRef.current = trigger;
    } else if (!focusedNode) {
      const activeElement = document.activeElement;
      if (activeElement instanceof HTMLElement || activeElement instanceof SVGElement) {
        contentTriggerRef.current = activeElement;
      }
    }

    engine.dispatch({ type: "focus", nodeId });
    if (engine.focusedNode?.id !== nodeId) {
      // The Engine rejected the focus (e.g. the guided journey only allows its
      // current Node). Keep the network as it was and explain why.
      const expected = engine.activeJourney?.mode === "linear" ? engine.currentJourneyNode : null;
      const clusterName = expected
        ? state.clusters.find((cluster) => cluster.id === expected.clusterId)?.name ?? expected.clusterId
        : null;
      setJourneyNotice(
        expected
          ? `No percurso guiado, o próximo conceito é «${expected.name}», em ${clusterName}.`
          : "Este conceito não está disponível no percurso atual.",
      );
      refresh();
      return;
    }

    setJourneyNotice(null);
    const node = state.nodes.find((candidate) => candidate.id === nodeId);
    if (node?.clusterId === INTERCONNECTIONS) {
      show(1, null, "relations");
    } else if (node) {
      show(2, node.clusterId, "deep-dive");
    }
    refresh();
  }

  function exploreInterconnections() {
    const interconnections = state.nodes.find((node) => node.clusterId === INTERCONNECTIONS);
    if (interconnections) focusNode(interconnections.id);
  }

  function revealCluster(clusterId: string) {
    if (clusterId === INTERCONNECTIONS) {
      exploreInterconnections();
      return;
    }
    dispatch("blur");
    show(2, clusterId, "concepts");
  }

  function revealConcepts() {
    const nextCluster = activeClusterId
      ?? state.clusters.find((cluster) => cluster.id !== INTERCONNECTIONS)?.id;
    if (nextCluster) revealCluster(nextCluster);
  }

  function deepenExploration() {
    const isOpen = (node: { functionalState: string }) => node.functionalState !== "locked";
    const preferredNode = state.journey?.currentNodeId
      ? state.nodes.find((node) => node.id === state.journey?.currentNodeId)
      : undefined;
    const clusterNode = activeClusterId
      ? state.nodes.find((node) => node.clusterId === activeClusterId && isOpen(node))
      : undefined;
    const fallbackNode = state.nodes.find((node) => node.clusterId !== INTERCONNECTIONS && isOpen(node));
    const nextNode = preferredNode && isOpen(preferredNode) ? preferredNode : clusterNode ?? fallbackNode;
    if (nextNode) focusNode(nextNode.id);
  }

  function closeFocusedNode() {
    const wasInterconnections = focusedNode?.clusterId === INTERCONNECTIONS;
    dispatch("blur");
    if (wasInterconnections) {
      show(1, null, "relations");
    } else {
      setLevel(2);
      setOrganicStage("concepts");
    }
    requestAnimationFrame(() => contentTriggerRef.current?.focus());
  }

  /** Completes the focused Node and moves on along the journey or the graph. */
  function completeFocusedNode() {
    if (!focusedNode) return;
    dispatch({ type: "complete", nodeId: focusedNode.id });
    const nextNode = engine.activeJourney?.mode === "linear"
      ? engine.currentJourneyNode
      : state.nodes[state.nodes.findIndex((node) => node.id === focusedNode.id) + 1];
    if (nextNode) {
      focusNode(nextNode.id);
    } else {
      closeFocusedNode();
    }
  }

  function startJourney(journeyId: string) {
    setJourneyNotice(null);
    dispatch({ type: "journeyStart", journeyId });
  }

  return {
    state,
    level,
    activeClusterId,
    activeClusterName: activeClusterId
      ? state.clusters.find((cluster) => cluster.id === activeClusterId)?.name ?? null
      : null,
    organicStage,
    journeyNotice,
    focusedNode,
    revealCore,
    revealClusters,
    revealCluster,
    revealConcepts,
    exploreInterconnections,
    deepenExploration,
    focusNode,
    closeFocusedNode,
    completeFocusedNode,
    startJourney,
  };
}
