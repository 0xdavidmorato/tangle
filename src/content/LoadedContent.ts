// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

import type { ContentReference } from "../graph";

export interface LoadedContent {
  readonly reference: ContentReference;
  readonly body: string;
}
