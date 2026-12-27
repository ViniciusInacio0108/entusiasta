import { numeroDoDia } from "@/dominio/dia";
import type { Relogio } from "@/dominio/portas";

const INTERVALO = 30_000;

/** Usa o relógio do aparelho. O dia vira à meia-noite de Brasília. */
export const relogioDeBrasilia: Relogio = {
  dia: () => numeroDoDia(),

  observar(aoMudar) {
    const relogio = window.setInterval(aoMudar, INTERVALO);
    document.addEventListener("visibilitychange", aoMudar);
    return () => {
      window.clearInterval(relogio);
      document.removeEventListener("visibilitychange", aoMudar);
    };
  },
};
