// © 2026 David Morato. Todos os direitos reservados. Ver LICENSE.
"use client";

import { useSyncExternalStore } from "react";

/**
 * Reads a CSS media query. During server rendering and hydration it returns
 * `serverValue`, then follows the browser without an extra effect pass.
 */
export function useMediaQuery(query: string, serverValue: boolean): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
