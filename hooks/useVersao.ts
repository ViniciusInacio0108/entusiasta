import { useSyncExternalStore } from "react";
import { Versao } from "@/lib/enums";

/** A partir desta largura, a de um notebook pequeno, vale a de computador. */
const TELA_DE_COMPUTADOR = "(min-width: 64rem)";

function assinar(ouvinte: () => void) {
  const consulta = window.matchMedia(TELA_DE_COMPUTADOR);
  consulta.addEventListener("change", ouvinte);
  return () => consulta.removeEventListener("change", ouvinte);
}

/** Qual versão mostrar. Muda na hora se a janela for redimensionada. */
export function useVersao(): Versao {
  return useSyncExternalStore(
    assinar,
    () =>
      window.matchMedia(TELA_DE_COMPUTADOR).matches
        ? Versao.Computador
        : Versao.Celular,
    () => Versao.Celular,
  );
}
