import { describe, expect, it } from "vitest";
import { Conquista, Nivel, TipoDePlaca } from "@/dominio/enums";
import { montarGaragem, nivelDaCarteira } from "@/dominio/regras/garagem";
import { PROGRESSO_INICIAL, type Progresso } from "@/dominio/regras/progresso";
import { CARROS, catalogo } from "./apoio";

const com = (dados: Partial<Progresso>) =>
  montarGaragem({ ...PROGRESSO_INICIAL, ...dados }, 1, catalogo);

describe("garagem", () => {
  it("sobe de nível conforme os carros", () => {
    expect(nivelDaCarteira(0).atual.nivel).toBe(Nivel.Aprendiz);
    expect(nivelDaCarteira(14).atual.nivel).toBe(Nivel.Motorista);
    expect(nivelDaCarteira(14).proximo?.nivel).toBe(Nivel.Piloto);
    expect(nivelDaCarteira(60).proximo).toBeNull();
  });

  it("começa vazia, com um estepe", () => {
    const { carros, carteira, titulo } = com({});
    expect(carros).toEqual([]);
    expect(titulo).toBe("0 carros na coleção");
    expect(carteira).toMatchObject({
      estepe: "1 guardado",
      avanco: 0,
      mensagem: "Faltam 5 carros para virar Motorista",
      ultimoCarro: null,
    });
  });

  it("separa os ícones dos carros por categoria", () => {
    const { carros } = com({
      garagem: [
        { id: "skyline", dia: 2, tentativa: 3 },
        { id: "uno", dia: 1, tentativa: 2 },
      ],
    });
    expect(carros.map(({ icone, placa, faixa }) => [icone, placa, faixa])).toEqual([
      [true, TipoDePlaca.Colecao, "Ícone"],
      [false, TipoDePlaca.Comum, "Hatch"],
    ]);
  });

  it("libera as conquistas pelo recorde, não pela sequência atual", () => {
    const ganhas = com({
      diasSeguidos: 1,
      recordeDias: 7,
      garagem: [{ id: "uno", dia: 1, tentativa: 1 }],
    }).conquistas.filter(({ ganhou }) => ganhou);
    expect(ganhas.map(({ nome }) => nome)).toEqual([
      Conquista.SeteDias,
      Conquista.DePrimeira,
    ]);
  });

  it.each([
    [4, Nivel.Aprendiz],
    [5, Nivel.Motorista],
    [19, Nivel.Motorista],
    [20, Nivel.Piloto],
    [59, Nivel.Piloto],
    [60, Nivel.Lenda],
  ])("com %i carros, o nível é %s", (carros, nivel) => {
    expect(nivelDaCarteira(carros).atual.nivel).toBe(nivel);
  });

  it("usa o singular quando falta um carro", () => {
    const garagem = CARROS.slice(0, 4).map(({ id }) => ({
      id,
      dia: 1,
      tentativa: 2,
    }));
    expect(com({ garagem }).carteira).toMatchObject({
      avanco: 80,
      mensagem: "Falta 1 carro para virar Motorista",
    });
  });

  it("no nível máximo, enche a barra", () => {
    const garagem = CARROS.slice(0, 60).map(({ id }) => ({
      id,
      dia: 1,
      tentativa: 2,
    }));
    expect(com({ garagem }).carteira).toMatchObject({
      nivel: Nivel.Lenda,
      avanco: 100,
      mensagem: "Você chegou ao nível máximo",
    });
  });

  it("pula um carro que saiu da lista", () => {
    const { carros, titulo } = com({
      garagem: [
        { id: "nao-existe", dia: 2, tentativa: 1 },
        { id: "uno", dia: 1, tentativa: 2 },
      ],
    });
    expect(carros.map(({ carro }) => carro.id)).toEqual(["uno"]);
    expect(titulo).toBe("1 carro na coleção");
  });

  it("avisa quando o estepe já foi usado", () => {
    expect(com({ estepes: 0 }).carteira.estepe).toBe("Usado");
  });
});
