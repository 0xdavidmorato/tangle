// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

export type ContentFormat = "markdown";

export interface ContentReference {
  path: string;
  format: ContentFormat;
}
