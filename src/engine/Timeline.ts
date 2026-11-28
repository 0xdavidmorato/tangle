// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { GlobalState } from "../graph/GlobalState";

export type TimelineStage = GlobalState;

  export interface Timeline {
  stages: TimelineStage[];
}
