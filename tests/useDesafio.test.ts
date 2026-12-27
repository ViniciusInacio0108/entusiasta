// @vitest-environment jsdom
import { act, cleanup, fireEvent, renderHook } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDesafio } from "@/hooks/useDesafio";
import { Situacao, Tela } from "@/dominio/enums";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { carroDoDia, CARROS, catalogo } from "./apoio";

const DIA = 1;
const carro = carroDoDia(DIA);
const [errado] = CARROS.filter(
  ({ id, letras }) => id !== carro.id && letras.length === carro.letras.length,
);

const salvar = vi.fn();

function abrir(inicial = { ...PROGRESSO_INICIAL, viuComoJogar: true }) {
  const { result } = renderHook(() => {
    const [progresso, setProgresso] = useState(inicial);
    salvar.mockImplementation(setProgresso);
    return useDesafio({ progresso, salvar, dia: DIA, carro, catalogo });
  });
  return result;
}

function teclar(...teclas: string[]) {
  for (const key of teclas) fireEvent.keyDown(document.body, { key });
}

const chutar = (nome: string) => teclar(...nome.toLowerCase(), "Enter");

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  salvar.mockReset();
});

describe("useDesafio", () => {
  it("na primeira visita, explica o jogo antes de começar", () => {
    const desafio = abrir(PROGRESSO_INICIAL);
    expect(desafio.current.tela).toBe(Tela.ComoJogar);

    teclar("a");
    expect(desafio.current.jogo.linhas[0].letras).toBe("");

    act(() => desafio.current.irPara(Tela.Jogo));
    expect(desafio.current.tela).toBe(Tela.Jogo);
  });

  it("digita e apaga pelo teclado físico", () => {
    const desafio = abrir();
    teclar("k", "o", "Backspace", "Shift");
    expect(desafio.current.jogo.linhas[0].letras).toBe("K");
  });

  it("ignora atalhos do navegador", () => {
    const desafio = abrir();
    fireEvent.keyDown(document.body, { key: "r", ctrlKey: true });
    expect(desafio.current.jogo.linhas[0].letras).toBe("");
  });

  it("avisa e não gasta a chance quando o palpite não vale", () => {
    const desafio = abrir();
    chutar("Z".repeat(carro.letras.length));
    expect(desafio.current.aviso?.texto).toContain("não está na lista");
    expect(desafio.current.jogo.linhas[0].atual).toBe(true);

    teclar("Backspace");
    expect(desafio.current.aviso).toBeNull();
  });

  it("salva o palpite e passa para a próxima chance", () => {
    const desafio = abrir();
    chutar(errado.letras);
    expect(desafio.current.jogo.linhas[1]).toMatchObject({
      atual: true,
      letras: "",
    });
    expect(salvar).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        partida: { dia: DIA, palpites: [errado.letras] },
      }),
    );
  });

  it("mostra as cores antes de abrir o resultado", () => {
    const desafio = abrir();
    chutar(carro.letras);
    expect(desafio.current.jogo.situacao).toBe(Situacao.Acertou);
    expect(desafio.current.tela).toBe(Tela.Jogo);

    act(() => vi.runAllTimers());
    expect(desafio.current.tela).toBe(Tela.Resultado);
  });

  it("vai para a garagem e volta", () => {
    const desafio = abrir();
    act(() => desafio.current.irPara(Tela.Garagem));
    expect(desafio.current.tela).toBe(Tela.Garagem);
    act(() => desafio.current.irPara(Tela.Jogo));
    expect(desafio.current.tela).toBe(Tela.Jogo);
  });
});
