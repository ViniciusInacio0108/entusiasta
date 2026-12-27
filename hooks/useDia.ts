import { useSyncExternalStore } from "react";
import type { Relogio } from "@/dominio/portas";

/** Número do desafio de hoje. Atualiza sozinho quando o dia vira. */
export function useDia(relogio: Relogio): number | null {
  return useSyncExternalStore(relogio.observar, relogio.dia, () => null);
}
