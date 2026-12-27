// @vitest-environment jsdom
import {
  act,
  cleanup,
  createEvent,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Jogo } from "@/components/Jogo";
import { DIA_INICIAL } from "@/dominio/dia";
import { Compartilhamento } from "@/dominio/enums";
import type { Servicos } from "@/dominio/portas";
import { relogioDeBrasilia } from "@/externo/relogio-de-brasilia";
import { PROGRESSO_INICIAL, type Progresso } from "@/dominio/regras/progresso";
import { Versao } from "@/lib/enums";
import { CALENDARIO, carroDoDia, CARROS, OUTROS_NOMES } from "./apoio";
import { simularTela } from "./tela";

const carro = carroDoDia(1);
const errados = CARROS.filter(
  ({ id, letras }) => id !== carro.id && letras.length === carro.letras.length,
)
  .slice(0, 5)
  .map(({ letras }) => letras);

const JA_VIU = { ...PROGRESSO_INICIAL, viuComoJogar: true };
const MEIO_DIA = new Date(`${DIA_INICIAL}T12:00:00-03:00`);

let salvo: Progresso;
let compartilhados: string[];
let servicos: Servicos;

async function abrir(versao: Versao) {
  simularTela({ computador: versao === Versao.Computador });
  await act(async () => {
    render(<Jogo servicos={servicos} />);
  });
}

/** Clica como no navegador, onde o botão clicado também recebe o foco. */
function clicar(nome: string) {
  const botao = screen.getByRole("button", { name: nome });
  botao.focus();
  fireEvent.click(botao);
}

/** Aperta a tecla no elemento em foco, como o teclado de verdade. */
const teclar = (key: string) =>
  fireEvent.keyDown(document.activeElement ?? document.body, { key });

function chutar(nome: string) {
  for (const letra of nome) clicar(letra);
  clicar("Chutar");
}

function chutarPeloTecladoFisico(nome: string) {
  for (const letra of nome.toLowerCase()) teclar(letra);
  teclar("Enter");
}

const esperar = (tempo: number) =>
  act(() => vi.advanceTimersByTimeAsync(tempo));
const esperarResultado = () => esperar(2000);

/** A volta é o único caminho diferente: menu no computador, seta no celular. */
const voltarDaGaragem = (versao: Versao) =>
  clicar(versao === Versao.Computador ? "Carro do dia" : "Voltar");

const palpites = () => screen.getByRole("region", { name: "Palpites" });
const titulo = () => screen.getByRole("heading", { level: 1 }).textContent;
const dicasAbertas = () =>
  screen
    .getAllByRole("definition")
    .map((dica) => dica.textContent)
    .filter((texto) => texto !== "Ainda fechada");

/** Tudo o que a pessoa vê e que não depende de onde fica na tela. */
function retrato() {
  const textos = (papel: string) =>
    screen.queryAllByRole(papel).map((item) => item.textContent);
  return {
    palpites: screen.queryByRole("region", { name: "Palpites" })?.textContent,
    teclas: Array.from(
      document.querySelectorAll("[data-teclado] button"),
      (tecla) => [tecla.textContent, tecla.className],
    ),
    dicas: [textos("term"), textos("definition")],
    avisos: textos("status"),
    // Sem ordem, porque cada versão arruma os blocos do seu jeito.
    textos: Array.from(
      document.querySelectorAll("main :is(h2, li, p, dl)"),
      (item) => item.textContent,
    ).sort(),
    salvo,
    compartilhados: [...compartilhados],
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(MEIO_DIA);
  window.scrollTo = vi.fn();
  salvo = JA_VIU;
  compartilhados = [];
  servicos = {
    carros: {
      carregar: async () => ({
        carros: CARROS,
        calendario: CALENDARIO,
        outrosNomes: OUTROS_NOMES,
      }),
    },
    progresso: {
      carregar: async () => salvo,
      salvar: async (novo) => {
        salvo = novo;
      },
      observar: () => () => {},
    },
    relogio: relogioDeBrasilia,
    compartilhar: async (texto) => {
      compartilhados.push(texto);
      return Compartilhamento.Copiado;
    },
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe.each(Object.values(Versao))("na versão de %s", (versao) => {
  it("explica o jogo só na primeira visita", async () => {
    salvo = PROGRESSO_INICIAL;
    await abrir(versao);
    expect(titulo()).toBe("Descubra o carro do dia");
    clicar("Jogar");
    expect(screen.getByText(carro.dica)).toBeDefined();
    expect(salvo.viuComoJogar).toBe(true);

    cleanup();
    await abrir(versao);
    expect(screen.getByText(carro.dica)).toBeDefined();
  });

  it("começa com a dica, a carroceria e cinco chances", async () => {
    await abrir(versao);
    expect(screen.getByText(carro.dica)).toBeDefined();
    expect(dicasAbertas()).toEqual([carro.carroceria]);
    expect(within(palpites()).getAllByText(/ª CHANCE$/)).toHaveLength(5);
  });

  it("digita, apaga e chuta pelos botões da tela", async () => {
    await abrir(versao);
    clicar("Z");
    clicar("Apagar");
    chutar(errados[0]);
    expect(salvo.partida?.palpites).toEqual([errados[0]]);
  });

  it("digita, apaga e chuta pelo teclado físico", async () => {
    await abrir(versao);
    teclar("z");
    teclar("Backspace");
    chutarPeloTecladoFisico(errados[0]);
    expect(salvo.partida?.palpites).toEqual([errados[0]]);
  });

  it("não gasta a chance com palpite que não vale", async () => {
    await abrir(versao);
    const aviso = () => screen.getByRole("status").textContent;
    clicar(errados[0][0]);
    clicar("Chutar");
    expect(aviso()).toContain("Faltam letras");
    clicar("Apagar");
    expect(aviso()).toBe("");

    chutar("Z".repeat(carro.letras.length));
    expect(aviso()).toContain("não está na lista");
    Array.from(carro.letras).forEach(() => clicar("Apagar"));

    chutar(errados[0]);
    chutar(errados[0]);
    expect(aviso()).toContain("já chutou");
    expect(salvo.partida?.palpites).toEqual([errados[0]]);
  });

  it("colore as letras de um carro que existe, mas nunca é a resposta", async () => {
    await abrir(versao);
    chutar("SENTRA");
    expect(salvo.partida?.palpites).toEqual(["SENTRA"]);
    expect(palpites().textContent).toContain("S, não tem.");
    expect(dicasAbertas()).toHaveLength(2);
  });

  it("mostra a separação do nome composto sem contar como letra", async () => {
    expect(carro.nome).toBe("Bel Air");
    await abrir(versao);
    expect(within(palpites()).getAllByText("espaço")).toHaveLength(5);

    clicar("B");
    const espaco = createEvent.keyDown(document.activeElement!, { key: " " });
    fireEvent(document.activeElement!, espaco);
    expect(espaco.defaultPrevented).toBe(true);
    clicar("Apagar");

    for (const tecla of "bel air") teclar(tecla);
    teclar("Enter");
    expect(salvo.partida?.palpites).toEqual(["BELAIR"]);
  });

  it("libera década, país e marca, um por erro", async () => {
    await abrir(versao);
    const { carroceria, decada, pais, marca } = carro;
    const dicas = [carroceria, decada, pais, marca];
    for (const quantas of [2, 3, 4]) {
      chutar(errados[quantas - 2]);
      expect(dicasAbertas()).toEqual(dicas.slice(0, quantas));
    }
  });

  it("no acerto, mostra o resultado e guarda o carro", async () => {
    await abrir(versao);
    chutar(errados[0]);
    chutar(carro.letras);
    expect(palpites()).toBeDefined();

    await esperarResultado();
    expect(titulo()).toBe("Acertou na 2ª chance");
    expect(screen.getByText(carro.curiosidade)).toBeDefined();

    clicar("Ver garagem");
    expect(titulo()).toBe("Garagem");
    expect(screen.getByText("1 carro na coleção")).toBeDefined();
    expect(screen.getByText(carro.nome.toUpperCase())).toBeDefined();
  });

  it("no erro, revela o carro e deixa a garagem vazia", async () => {
    await abrir(versao);
    errados.forEach(chutar);
    await esperarResultado();
    expect(titulo()).toBe("Não foi dessa vez");
    expect(screen.getByText("O CARRO ERA")).toBeDefined();
    expect(salvo).toMatchObject({ diasSeguidos: 1, garagem: [] });

    clicar("Ver garagem");
    expect(screen.getByText(/garagem está vazia/)).toBeDefined();
  });

  it("compartilha o resultado sem revelar o carro", async () => {
    await abrir(versao);
    chutar(carro.letras);
    await esperarResultado();
    clicar("Compartilhar resultado");
    await esperar(0);
    expect(screen.getByRole("status").textContent).toContain("copiado");
    expect(compartilhados).toHaveLength(1);
    expect(compartilhados[0]).toContain("Acertei na 1ª de 5");
    expect(compartilhados[0]).not.toContain(carro.letras);
  });

  it("depois de visitar outra página, o Enter ainda chuta", async () => {
    await abrir(versao);
    clicar("Garagem");
    voltarDaGaragem(versao);
    chutarPeloTecladoFisico(errados[0]);
    expect(salvo.partida?.palpites).toEqual([errados[0]]);

    clicar("Como jogar");
    clicar("Jogar");
    chutarPeloTecladoFisico(errados[1]);
    expect(salvo.partida?.palpites).toEqual(errados.slice(0, 2));
  });

  it("continua a partida depois de recarregar", async () => {
    await abrir(versao);
    chutar(errados[0]);
    cleanup();
    await abrir(versao);
    expect(dicasAbertas()).toHaveLength(2);
    chutar(carro.letras);
    await esperarResultado();
    expect(titulo()).toBe("Acertou na 2ª chance");
  });

  it("troca de carro quando o dia vira", async () => {
    await abrir(versao);
    chutar(carro.letras);
    await esperar(24 * 60 * 60 * 1000);
    expect(screen.getByText(carroDoDia(2).dica)).toBeDefined();
    expect(dicasAbertas()).toHaveLength(1);
  });
});

describe("celular e computador lado a lado", () => {
  /** Joga a mesma partida e guarda o que apareceu depois de cada passo. */
  async function jogar(versao: Versao, nomes: string[]) {
    salvo = PROGRESSO_INICIAL;
    compartilhados = [];
    vi.setSystemTime(MEIO_DIA);
    const passos = [];

    await abrir(versao);
    passos.push(retrato());
    clicar("Jogar");
    passos.push(retrato());
    clicar("Chutar");
    passos.push(retrato());
    for (const nome of nomes) {
      chutar(nome);
      passos.push(retrato());
    }
    await esperarResultado();
    passos.push(retrato());
    clicar("Compartilhar resultado");
    await esperar(0);
    passos.push(retrato());
    clicar("Ver garagem");
    passos.push(retrato());
    voltarDaGaragem(versao);
    passos.push(retrato());

    cleanup();
    return passos;
  }

  it.each([
    ["acerto de primeira", [carro.letras]],
    ["acerto na última chance", [...errados.slice(0, 4), carro.letras]],
    ["derrota", errados],
  ])("mostram e salvam o mesmo em: %s", async (_, nomes) => {
    const celular = await jogar(Versao.Celular, nomes);
    const computador = await jogar(Versao.Computador, nomes);
    expect(celular).toHaveLength(nomes.length + 7);
    expect(computador).toEqual(celular);
  });
});
