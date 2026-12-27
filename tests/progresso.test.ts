import { describe, expect, it } from "vitest";
import {
  diasSeguidosAte,
  validarProgresso,
  MAXIMO_DE_ESTEPES,
  palpitesDoDia,
  PROGRESSO_INICIAL,
} from "@/dominio/regras/progresso";
import { acertar, carroDoDia, chutar, errar, totalDeCarros } from "./apoio";

describe("progresso", () => {
  it("conta dias, acertos e garagem", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 2);
    expect(p).toMatchObject({ diasSeguidos: 2, recordeAcertos: 2 });
    expect(p.garagem.map((ganho) => ganho.id)).toEqual([
      carroDoDia(2).id,
      carroDoDia(1).id,
    ]);
  });

  it("ao errar, mantém os dias e o recorde e zera os acertos seguidos", () => {
    const p = errar(acertar(PROGRESSO_INICIAL, 1), 2);
    expect(p).toMatchObject({
      diasSeguidos: 2,
      acertosSeguidos: 0,
      recordeAcertos: 1,
    });
    expect(p.garagem).toHaveLength(1);
  });

  it("não conta nada depois que a partida acabou", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    expect(acertar(p, 1)).toBe(p);
  });

  it("usa o estepe em um dia perdido, e só uma vez", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 3);
    expect(p).toMatchObject({ diasSeguidos: 2, estepes: 0 });
    expect(diasSeguidosAte(p, 5)).toBe(0);
    expect(acertar(p, 5).diasSeguidos).toBe(1);
  });

  it("não cobre dois dias perdidos nem gasta o estepe à toa", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 4);
    expect(p).toMatchObject({ diasSeguidos: 1, estepes: 1 });
  });

  it("devolve o estepe ao completar 7 dias seguidos", () => {
    let p = acertar(acertar(PROGRESSO_INICIAL, 1), 3);
    for (let dia = 4; dia <= 7; dia++) p = acertar(p, dia);
    expect(p).toMatchObject({ diasSeguidos: 6, estepes: 0 });
    expect(acertar(p, 8)).toMatchObject({ diasSeguidos: 7, estepes: 1 });
  });

  it("recupera o que foi salvo e ignora dados estragados", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    expect(validarProgresso(JSON.parse(JSON.stringify(p)))).toEqual(p);
    const garagem = [null, { id: "uno" }, { id: 7, dia: 1, tentativa: 1 }];
    expect(validarProgresso({ versao: 1, garagem }).garagem).toEqual([]);
  });

  it("guarda os palpites sem mexer nas sequências durante a partida", () => {
    const p = chutar(PROGRESSO_INICIAL, 1, "XXX");
    expect(palpitesDoDia(p, 1)).toEqual(["XXX"]);
    expect(p).toMatchObject({ ultimoDia: null, diasSeguidos: 0 });
  });

  it("começa o dia seguinte sem os palpites de ontem", () => {
    expect(palpitesDoDia(errar(PROGRESSO_INICIAL, 1), 2)).toEqual([]);
  });

  it("não altera o progresso recebido", () => {
    const antes = structuredClone(PROGRESSO_INICIAL);
    acertar(PROGRESSO_INICIAL, 1);
    expect(PROGRESSO_INICIAL).toEqual(antes);
  });

  it("guarda em qual tentativa o carro foi ganho", () => {
    const p = acertar(chutar(PROGRESSO_INICIAL, 1, "XXX"), 1);
    expect(p.garagem).toEqual([{ id: carroDoDia(1).id, dia: 1, tentativa: 2 }]);
  });

  it("não repete na garagem um carro que voltou no calendário", () => {
    const volta = 1 + totalDeCarros;
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), volta);
    expect(p.garagem).toHaveLength(1);
    expect(p.recordeAcertos).toBe(2);
  });

  it("mantém o recorde de dias quando a sequência quebra", () => {
    let p = PROGRESSO_INICIAL;
    for (let dia = 1; dia <= 4; dia++) p = acertar(p, dia);
    expect(acertar(p, 10)).toMatchObject({ diasSeguidos: 1, recordeDias: 4 });
  });

  it("nunca guarda mais de um estepe", () => {
    let p = PROGRESSO_INICIAL;
    for (let dia = 1; dia <= 14; dia++) p = acertar(p, dia);
    expect(p).toMatchObject({ diasSeguidos: 14, estepes: MAXIMO_DE_ESTEPES });
  });

  it("mostra a sequência até o último dia em que ela ainda pode ser salva", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    expect([1, 2, 3, 4].map((dia) => diasSeguidosAte(p, dia))).toEqual([
      1, 1, 1, 0,
    ]);
    expect(diasSeguidosAte(PROGRESSO_INICIAL, 1)).toBe(0);
  });

  it("não conta de novo um dia que já passou", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 2);
    expect(acertar(p, 1)).toMatchObject({ diasSeguidos: 2, ultimoDia: 2 });
  });

  it.each([
    ["vazio", null],
    ["indefinido", undefined],
    ["de outra versão", { versao: 2, diasSeguidos: 9 }],
    ["que não é objeto", "oi"],
  ])("começa do zero com progresso %s", (_, dados) => {
    expect(validarProgresso(dados)).toEqual(PROGRESSO_INICIAL);
  });

  it("corrige números impossíveis", () => {
    const p = validarProgresso({
      versao: 1,
      diasSeguidos: -3,
      recordeAcertos: "8",
      estepes: 99,
    });
    expect(p).toMatchObject({
      diasSeguidos: 0,
      recordeAcertos: 0,
      estepes: MAXIMO_DE_ESTEPES,
    });
  });
});
