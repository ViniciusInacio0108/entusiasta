import type { Relogio } from "@/dominio/portas";
import { relogioDeBrasilia } from "./relogio-de-brasilia";

export const CHAVE_DOS_DIAS_PULADOS = "entusiasta:teste:dias-pulados";

const ouvintes = new Set<() => void>();

const diasPulados = () =>
  Number(localStorage.getItem(CHAVE_DOS_DIAS_PULADOS)) || 0;

function guardar(dias: number) {
  localStorage.setItem(CHAVE_DOS_DIAS_PULADOS, String(dias));
  ouvintes.forEach((avisar) => avisar());
}

/** Anda para a frente quando o testador pede. Não vai para produção. */
export const relogioDeTeste = {
  dia: () => relogioDeBrasilia.dia() + diasPulados(),

  observar(aoMudar: () => void) {
    ouvintes.add(aoMudar);
    const parar = relogioDeBrasilia.observar(aoMudar);
    return () => {
      ouvintes.delete(aoMudar);
      parar();
    };
  },

  pularDia: () => guardar(diasPulados() + 1),
  voltarParaHoje: () => guardar(0),
} satisfies Relogio & Record<string, unknown>;
