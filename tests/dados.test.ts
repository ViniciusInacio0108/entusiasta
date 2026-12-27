import { describe, expect, it } from "vitest";
import foraDoJogo from "@/dados/fora-do-jogo.json";
import { letrasDoNome, separadoresDoNome } from "@/dominio/nome";
import { CorApagada } from "@/lib/cores";
import { corDoCarro, coresDoDesenho, desenhoDoCarro, DESENHOS_CATEGORIA, ICONES } from "@/lib/desenhos";
import { DIA_INICIAL, numeroDoDia } from "@/dominio/dia";
import { Categoria, EstadoDoDesenho } from "@/dominio/enums";
import {
  CALENDARIO,
  carroDoDia,
  carroPorId,
  CARROS,
  estaNaLista,
  OUTROS_NOMES,
  totalDeCarros,
} from "./apoio";

describe("dados", () => {
  it("só coloca no calendário carros conferidos, sem repetir", () => {
    expect(new Set(CALENDARIO).size).toBe(CALENDARIO.length);
    for (const id of CALENDARIO) expect(carroPorId(id)?.conferido).toBe(true);
  });

  it("não tem dois carros com o mesmo nome na placa", () => {
    expect(new Set(CARROS.map((carro) => carro.letras)).size).toBe(CARROS.length);
    for (const carro of CARROS) expect(carro.letras).toMatch(/^[A-Z0-9]{3,12}$/);
  });

  it("o que se digita é o nome sem espaço, hífen e acento", () => {
    for (const { nome, letras } of CARROS) {
      expect(letrasDoNome(nome)).toBe(letras);
      expect(separadoresDoNome(nome)).toHaveLength(letras.length);
    }
  });

  it("aceita muitos carros além dos que podem ser a resposta", () => {
    const outros = OUTROS_NOMES.map(letrasDoNome);
    expect(new Set([...outros, ...CARROS.map(({ letras }) => letras)]).size).toBe(
      outros.length + CARROS.length,
    );
    for (const letras of outros) expect(letras).toMatch(/^[A-Z0-9]{3,12}$/);
    for (const { nome } of foraDoJogo) {
      expect(estaNaLista(letrasDoNome(nome))).toBe(true);
    }
  });

  it("para cada tamanho de resposta, há pelo menos 50 palpites possíveis", () => {
    const nomes = [...OUTROS_NOMES, ...CARROS.map(({ nome }) => nome)];
    for (const tamanho of new Set(CARROS.map(({ letras }) => letras.length))) {
      const possiveis = nomes.filter(
        (nome) => letrasDoNome(nome).length === tamanho,
      );
      expect(possiveis.length).toBeGreaterThanOrEqual(50);
    }
  });

  it("só usa categorias que existem no enum", () => {
    const categorias = Object.values(Categoria);
    for (const carro of CARROS) expect(categorias).toContain(carro.categoria);
  });

  it("todo ícone da lista tem desenho próprio, e só ele", () => {
    const icones = CARROS.filter((carro) => carro.icone).map(({ id }) => id);
    expect(Object.keys(ICONES).sort()).toEqual(icones.sort());
  });
});

describe("carros", () => {
  it("recomeça o calendário quando ele acaba", () => {
    expect(carroDoDia(CALENDARIO.length + 1)).toBe(carroDoDia(1));
    expect(carroDoDia(0)).toBe(carroDoDia(CALENDARIO.length));
  });

  it("reconhece só nomes da lista", () => {
    expect(estaNaLista("FUSCA")).toBe(true);
    expect(estaNaLista("Fusca")).toBe(false);
    expect(estaNaLista("ZZZZZ")).toBe(false);
    expect(totalDeCarros).toBe(CARROS.length);
  });

  it("todo carro tem dica, curiosidade e as quatro dicas extras", () => {
    for (const carro of CARROS) {
      const { dica, curiosidade, decada, pais, carroceria, marca } = carro;
      const textos = [dica, curiosidade, decada, pais, carroceria, marca];
      expect(textos.every((texto) => texto.trim())).toBe(true);
    }
  });

  it("a dica inicial não entrega o nome", () => {
    for (const carro of CARROS) {
      const palavras = carro.dica
        .normalize("NFD")
        .toUpperCase()
        .split(/[^A-Z0-9]+/);
      expect(palavras).not.toContain(carro.letras);
    }
  });
});

describe("desenhos", () => {
  it("ícone usa desenho e cor próprios", () => {
    const skyline = carroPorId("skyline")!;
    expect(desenhoDoCarro(skyline)).toBe(ICONES.skyline);
    expect(corDoCarro(skyline)).toBe(ICONES.skyline?.cor);
  });

  it("os outros usam o desenho da categoria, com cor fixa", () => {
    const uno = carroPorId("uno")!;
    expect(desenhoDoCarro(uno)).toBe(DESENHOS_CATEGORIA[Categoria.Hatch]);
    expect(corDoCarro(uno)).toBe(corDoCarro({ ...uno }));
  });

  it("ícone novo sem desenho usa o da categoria", () => {
    const novo = { ...carroPorId("uno")!, id: "novo", icone: true };
    expect(desenhoDoCarro(novo)).toBe(DESENHOS_CATEGORIA[Categoria.Hatch]);
    expect(corDoCarro(novo)).toMatch(/^#/);
  });

  it("apagado, todo carro fica com as mesmas cores", () => {
    const cores = (id: string, estado: EstadoDoDesenho) =>
      coresDoDesenho(carroPorId(id)!, estado);
    expect(cores("skyline", EstadoDoDesenho.Apagado)).toEqual({
      lataria: CorApagada.Lataria,
      teto: CorApagada.Teto,
    });
    expect(cores("uno", EstadoDoDesenho.Apagado)).toEqual(
      cores("skyline", EstadoDoDesenho.Apagado),
    );
    expect(cores("skyline", EstadoDoDesenho.Normal).lataria).toBe(
      ICONES.skyline?.cor,
    );
  });
});

describe("dia", () => {
  it("vira à meia-noite de Brasília", () => {
    expect(numeroDoDia(new Date("2026-12-28T02:59:00Z"))).toBe(1);
    expect(numeroDoDia(new Date("2026-12-28T03:00:00Z"))).toBe(2);
  });

  it("começa no desafio nº 1 e conta certo na virada do ano", () => {
    expect(numeroDoDia(new Date(`${DIA_INICIAL}T12:00:00-03:00`))).toBe(1);
    expect(numeroDoDia(new Date("2027-01-01T12:00:00-03:00"))).toBe(6);
  });
});
