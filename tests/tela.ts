import { act } from "@testing-library/react";

const ouvintes = new Set<() => void>();
let computador = false;

/** O jsdom não tem matchMedia. Aqui o teste escolhe a tela e pode trocá-la. */
export function simularTela(tela: { computador: boolean }) {
  computador = tela.computador;
  window.matchMedia = () =>
    ({
      matches: computador,
      addEventListener: (_: string, ouvinte: () => void) =>
        ouvintes.add(ouvinte),
      removeEventListener: (_: string, ouvinte: () => void) =>
        ouvintes.delete(ouvinte),
    }) as unknown as MediaQueryList;
  act(() => ouvintes.forEach((ouvinte) => ouvinte()));
}
