import { useSyncExternalStore } from "react";
import { numeroDoDia } from "@/dominio/dia";

const INTERVALO = 30_000;

function assinar(ouvinte: () => void) {
  const relogio = window.setInterval(ouvinte, INTERVALO);
  document.addEventListener("visibilitychange", ouvinte);
  return () => {
    window.clearInterval(relogio);
    document.removeEventListener("visibilitychange", ouvinte);
  };
}

/** Número do desafio de hoje. Atualiza sozinho quando o dia vira. */
export function useDia(): number | null {
  return useSyncExternalStore(assinar, () => numeroDoDia(), () => null);
}
