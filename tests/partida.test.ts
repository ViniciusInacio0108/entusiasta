import { describe, expect, it } from "vitest";
import { Marca, Situacao, TipoDeDica } from "@/dominio/enums";
import {
  avaliar,
  dicasDoCarro,
  marcasDoTeclado,
  situacaoDaPartida,
} from "@/dominio/regras/partida";
import { CARROS } from "./apoio";

const cores = (palpite: string, resposta: string) =>
  avaliar(palpite, resposta)
    .map((marca) => marca[0])
    .join("");

describe("avaliar", () => {
  it("marca letra certa, fora do lugar e ausente", () => {
    expect(cores("MONZA", "KOMBI")).toBe("fcaaa");
    expect(cores("KOMBI", "KOMBI")).toBe("ccccc");
  });

  it("não marca letra repetida além do que existe na resposta", () => {
    expect(cores("DOBLO", "KOMBI")).toBe("acfaa");
    expect(cores("PASSAT", "TEMPRA")).toBe("ffaaaf");
  });

  it("dá preferência à letra no lugar certo", () => {
    expect(cores("OOOOO", "KOMBI")).toBe("acaaa");
  });

  it("compara números como letras", () => {
    expect(cores("206", "240")).toBe("cfa");
  });

  it("começa com o teclado sem cores", () => {
    expect(marcasDoTeclado([], "KOMBI")).toEqual({});
  });

  it("mantém no teclado a melhor marca de cada letra", () => {
    expect(marcasDoTeclado(["MONZA", "DOBLO"], "KOMBI")).toMatchObject({
      O: Marca.Certa,
      M: Marca.Fora,
      B: Marca.Fora,
      Z: Marca.Ausente,
    });
  });
});

describe("partida", () => {
  it("termina no acerto ou na quinta chance", () => {
    expect(situacaoDaPartida(["FUSCA"], "KOMBI")).toBe(Situacao.Jogando);
    expect(situacaoDaPartida(["FUSCA", "KOMBI"], "KOMBI")).toBe(Situacao.Acertou);
    expect(situacaoDaPartida(Array(5).fill("FUSCA"), "KOMBI")).toBe(Situacao.Errou);
  });

  it("libera uma dica por erro, até acabarem", () => {
    const abertas = (erros: number) =>
      dicasDoCarro(CARROS[0], erros).filter((dica) => dica.valor).length;
    expect([0, 1, 3, 4].map(abertas)).toEqual([1, 2, 4, 4]);
  });

  it("vale acertar na última chance", () => {
    const palpites = [...Array(4).fill("FUSCA"), "KOMBI"];
    expect(situacaoDaPartida(palpites, "KOMBI")).toBe(Situacao.Acertou);
  });

  it("libera as dicas na ordem combinada", () => {
    expect(dicasDoCarro(CARROS[0], 4).map((dica) => dica.titulo)).toEqual([
      TipoDeDica.Carroceria,
      TipoDeDica.Decada,
      TipoDeDica.Pais,
      TipoDeDica.Marca,
    ]);
  });
});
