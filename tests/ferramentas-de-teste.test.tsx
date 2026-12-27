// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AplicacaoDeTeste } from "@/app/teste/AplicacaoDeTeste";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { CHAVE } from "@/externo/progresso-no-navegador";
import { acertar, carroDoDia } from "./apoio";
import { simularTela } from "./tela";

const abrir = () => act(async () => void render(<AplicacaoDeTeste />));
const clicar = (nome: string) =>
  act(async () => void fireEvent.click(screen.getByRole("button", { name: nome })));
const salvo = () => JSON.parse(localStorage.getItem(CHAVE)!);

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-27T15:00:00Z") });
  window.scrollTo = vi.fn();
  simularTela({ computador: false });
  // Já acertou o carro de hoje.
  const progresso = { ...PROGRESSO_INICIAL, viuComoJogar: true };
  localStorage.setItem(CHAVE, JSON.stringify(acertar(progresso, 1)));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
});

describe("ferramentas de teste", () => {
  it("quem já acertou pula para o próximo carro e joga normalmente", async () => {
    await abrir();
    expect(screen.getByText("Acertou de primeira!")).toBeDefined();

    await clicar("Próximo carro");
    const carro = carroDoDia(2);
    expect(screen.getByText(carro.dica)).toBeDefined();

    for (const key of [...carro.letras, "Enter"]) {
      fireEvent.keyDown(document.body, { key });
    }
    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(screen.getByText("Acertou de primeira!")).toBeDefined();
    expect(salvo().garagem).toHaveLength(2);
    expect(salvo().diasSeguidos).toBe(2);
  });

  it("recarregar a página continua no carro pulado", async () => {
    await abrir();
    await clicar("Próximo carro");
    await clicar("Próximo carro");
    cleanup();
    await abrir();
    expect(screen.getByText(carroDoDia(3).dica)).toBeDefined();
  });

  it("zerar tudo volta para hoje como quem nunca jogou", async () => {
    await abrir();
    await clicar("Próximo carro");
    await clicar("Zerar tudo");
    expect(salvo()).toEqual(PROGRESSO_INICIAL);
    await clicar("Jogar");
    expect(screen.getByText(carroDoDia(1).dica)).toBeDefined();
  });
});
