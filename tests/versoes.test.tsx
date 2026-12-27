// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Jogo } from "@/components/Jogo";
import { Compartilhamento } from "@/dominio/enums";
import type { Servicos } from "@/dominio/portas";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { CALENDARIO, CARROS } from "./apoio";
import { simularTela } from "./tela";

const servicos: Servicos = {
  carros: {
    carregar: async () => ({ carros: CARROS, calendario: CALENDARIO, outrosNomes: [] }),
  },
  progresso: {
    carregar: async () => ({ ...PROGRESSO_INICIAL, viuComoJogar: true }),
    salvar: async () => {},
    observar: () => () => {},
  },
  relogio: { dia: () => 1, observar: () => () => {} },
  compartilhar: async () => Compartilhamento.Copiado,
};

const abrir = (tela: { computador: boolean }) => {
  simularTela(tela);
  return act(async () => {
    render(<Jogo servicos={servicos} />);
  });
};
const clicar = (nome: string) =>
  fireEvent.click(screen.getByRole("button", { name: nome }));
const titulo = () => screen.getByRole("heading", { level: 1 }).textContent;

beforeEach(() => {
  window.scrollTo = vi.fn();
});
afterEach(cleanup);

describe("versões", () => {
  it("no computador, o menu aparece em todas as páginas", async () => {
    await abrir({ computador: true });
    for (const [nome, esperado] of [
      ["Garagem", "Garagem"],
      ["Como jogar", "Descubra o carro do dia"],
      ["Carro do dia", "Entusiasta"],
    ]) {
      clicar(nome);
      expect(titulo()).toBe(esperado);
      const atual = screen.getByRole("button", { current: "page" });
      expect(atual.textContent).toBe(nome);
    }
  });

  it("no celular, a garagem tem botão de voltar em vez do menu", async () => {
    await abrir({ computador: false });
    clicar("Garagem");
    expect(titulo()).toBe("Garagem");
    expect(screen.queryByRole("navigation")).toBeNull();
    clicar("Voltar");
    expect(titulo()).toBe("Entusiasta");
  });

  it("mudar o tamanho da janela não perde o que foi digitado", async () => {
    await abrir({ computador: true });
    clicar("Q");
    simularTela({ computador: false });
    expect(screen.queryByText("Carro do dia")).toBeNull();
    const palpites = screen.getByRole("region", { name: "Palpites" });
    expect(palpites.textContent).toContain("1ª CHANCEQ");
  });
});
