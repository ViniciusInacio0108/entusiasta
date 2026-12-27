// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Jogo } from "@/components/Jogo";
import type { Carro } from "@/dominio/carro";
import { Compartilhamento } from "@/dominio/enums";
import type { Servicos } from "@/dominio/portas";
import { PROGRESSO_INICIAL, type Progresso } from "@/dominio/regras/progresso";
import { carroPorId } from "./apoio";
import { simularTela } from "./tela";

const ATRASO = 500;

const carro: Carro = {
  ...carroPorId("uno")!,
  id: "carro-do-banco",
  nome: "Banco",
  letras: "BANCO",
  dica: "Esta dica veio do banco.",
};

/** Um backend de mentira: responde com atraso e guarda tudo longe do navegador. */
function criarBackend() {
  let guardado: Progresso = { ...PROGRESSO_INICIAL, viuComoJogar: true };
  let avisar = () => {};
  const responder = <T,>(valor: () => T) =>
    new Promise<T>((resolver) => setTimeout(() => resolver(valor()), ATRASO));

  const servicos = {
    carros: {
      carregar: vi.fn(() =>
        responder(() => ({ carros: [carro], calendario: [carro.id], outrosNomes: [] })),
      ),
    },
    progresso: {
      carregar: vi.fn(() => responder(() => guardado)),
      salvar: vi.fn(async (novo: Progresso) => {
        guardado = novo;
      }),
      observar: (aoMudar: () => void) => {
        avisar = aoMudar;
        return () => {};
      },
    },
    relogio: { dia: () => 1, observar: () => () => {} },
    compartilhar: vi.fn(async () => Compartilhamento.Copiado),
  } satisfies Servicos;

  return {
    servicos,
    mudarEmOutroAparelho(novo: Progresso) {
      guardado = novo;
      avisar();
    },
  };
}

const esperar = (tempo = ATRASO) =>
  act(() => vi.advanceTimersByTimeAsync(tempo));

function chutar(nome: string) {
  for (const key of [...nome, "Enter"]) {
    fireEvent.keyDown(document.body, { key });
  }
}

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  simularTela({ computador: false });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("troca da fonte de dados", () => {
  it("joga uma partida inteira com dados de um backend", async () => {
    const { servicos } = criarBackend();
    render(<Jogo servicos={servicos} />);
    expect(screen.queryByText(carro.dica)).toBeNull();

    await esperar();
    expect(screen.getByText(carro.dica)).toBeDefined();

    chutar(carro.letras);
    await esperar(5000);
    expect(screen.getByText("Acertou de primeira!")).toBeDefined();
    expect(servicos.progresso.salvar).toHaveBeenLastCalledWith(
      expect.objectContaining({
        garagem: [expect.objectContaining({ id: carro.id })],
      }),
    );
    expect(localStorage).toHaveLength(0);

    fireEvent.click(screen.getByText("Compartilhar resultado"));
    await esperar();
    expect(servicos.compartilhar).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toContain("copiado");
  });

  it.each(["carros", "progresso"] as const)(
    "quando %s não carrega, deixa tentar de novo",
    async (qual) => {
      vi.spyOn(console, "error").mockImplementation(() => {});
      const { servicos } = criarBackend();
      servicos[qual].carregar.mockRejectedValueOnce(new Error("fora do ar"));
      render(<Jogo servicos={servicos} />);
      await esperar();
      expect(screen.getByRole("alert")).toBeDefined();
      expect(servicos.progresso.salvar).not.toHaveBeenCalled();

      fireEvent.click(screen.getByText("Tentar de novo"));
      expect(screen.queryByRole("alert")).toBeNull();
      await esperar();
      expect(screen.getByText(carro.dica)).toBeDefined();
    },
  );

  it("atualiza quando o progresso muda em outro lugar", async () => {
    const backend = criarBackend();
    render(<Jogo servicos={backend.servicos} />);
    await esperar();
    backend.mudarEmOutroAparelho(PROGRESSO_INICIAL);
    await esperar();
    expect(screen.queryByText(carro.dica)).toBeNull();
    expect(screen.getByRole("button", { name: "Jogar" })).toBeDefined();
  });
});
