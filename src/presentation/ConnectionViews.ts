// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type {
  PresentationConnection,
  PresentationEmphasis,
  PresentationNode,
  PresentationState,
} from "./PresentationState";

/**
 * Visual summary of every Connection between two Clusters. The network shows
 * one link per pair of pillars, so several Connections between the same
 * pillars do not draw overlapping lines.
 */
export interface ClusterLink {
  readonly id: string;
  readonly sourceClusterId: string;
  readonly targetClusterId: string;
  readonly connectionIds: readonly string[];
  readonly intensity: number;
  readonly priority: number;
  readonly emphasis: Exclude<PresentationEmphasis, "related">;
}

/** A Connection seen from the Node currently in focus. */
export interface FocusRelation {
  readonly connectionId: string;
  readonly node: PresentationNode;
  readonly meaning: string;
  readonly role: "mutual" | "influences" | "influenced-by";
}

export function createClusterLinks(
  state: Pick<PresentationState, "nodes" | "connections">,
  excludedClusterIds: readonly string[] = [],
): ClusterLink[] {
  const clusterByNodeId = new Map(
    state.nodes.map((node) => [node.id, node.clusterId]),
  );
  const links = new Map<string, {
    sourceClusterId: string;
    targetClusterId: string;
    connections: PresentationConnection[];
  }>();

  for (const connection of state.connections) {
    const source = clusterByNodeId.get(connection.sourceNodeId);
    const target = clusterByNodeId.get(connection.targetNodeId);
    if (
      !source || !target || source === target ||
      excludedClusterIds.includes(source) || excludedClusterIds.includes(target)
    ) {
      continue;
    }

    const [first, second] = [source, target].sort() as [string, string];
    const id = `${first}--${second}`;
    const link = links.get(id) ?? {
      sourceClusterId: first,
      targetClusterId: second,
      connections: [],
    };
    link.connections.push(connection);
    links.set(id, link);
  }

  return [...links.entries()].map(([id, link]) => ({
    id,
    sourceClusterId: link.sourceClusterId,
    targetClusterId: link.targetClusterId,
    connectionIds: link.connections.map((connection) => connection.id),
    intensity: Math.max(...link.connections.map((connection) => connection.intensity)),
    priority: Math.max(...link.connections.map((connection) => connection.priority)),
    emphasis: link.connections.some((connection) => connection.emphasis === "primary")
      ? "primary"
      : "context",
  }));
}

export function createFocusRelations(
  state: Pick<PresentationState, "nodes" | "connections">,
): FocusRelation[] {
  const focused = state.nodes.find((node) => node.emphasis === "primary");
  if (!focused) return [];

  return state.connections
    .filter((connection) => connection.emphasis === "primary")
    .flatMap((connection) => {
      const isSource = connection.sourceNodeId === focused.id;
      const otherId = isSource ? connection.targetNodeId : connection.sourceNodeId;
      const node = state.nodes.find((candidate) => candidate.id === otherId);
      if (!node) return [];

      return [{
        connectionId: connection.id,
        node,
        meaning: connection.meaning,
        role: connection.direction === "bidirectional"
          ? "mutual"
          : isSource
            ? "influences"
            : "influenced-by",
      } satisfies FocusRelation];
    })
    .sort((first, second) => {
      const firstConnection = state.connections.find((connection) => connection.id === first.connectionId)!;
      const secondConnection = state.connections.find((connection) => connection.id === second.connectionId)!;
      return secondConnection.priority - firstConnection.priority;
    });
}
