// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.

export interface ContentSource {
  read(path: string): Promise<string>;
}
