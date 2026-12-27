import { describe, expect, it } from "vitest";
import {
  EstadoDaPlaca,
  PalpiteRecusado,
  Situacao,
  Tela,
  TipoDeDica,
} from "@/dominio/enums";
import {
  apagarLetra,
  avisoDoPalpite,
  digitarLetra,
  ehLetraOuNumero,
  montarJogoDoDia,
  recusarPalpite,
  telaAtual,
} from "@/dominio/regras/jogo-do-dia";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { acertar, carroDoDia, CARROS, catalogo, chutar } from "./apoio";

const carro = carroDoDia(1);
const outro = CARROS.find(
  ({ id, letras }) => id !== carro.id && letras.length === carro.letras.length,
)!;

describe("jogo do dia", () => {
  it("mostra o que está sendo digitado na linha atual", () => {
    const { linhas } = montarJogoDoDia(PROGRESSO_INICIAL, 1, carro, "AB");
    expect(linhas).toHaveLength(5);
    expect(linhas[0]).toMatchObject({ letras: "AB", atual: true });
    expect(linhas.map((linha) => linha.estado)).toEqual([
      EstadoDaPlaca.Normal,
      ...Array(4).fill(EstadoDaPlaca.Apagada),
    ]);
  });

  it("começa só com a carroceria aberta", () => {
    const { dicas } = montarJogoDoDia(PROGRESSO_INICIAL, 1, carro, "");
    expect(dicas.filter((dica) => dica.valor)).toEqual([
      { titulo: TipoDeDica.Carroceria, valor: carro.carroceria },
    ]);
  });

  it("libera uma dica e passa para a próxima linha depois de um erro", () => {
    const p = chutar(PROGRESSO_INICIAL, 1, outro.letras);
    const { linhas, dicas } = montarJogoDoDia(p, 1, carro, "");
    expect(linhas[0].marcas).toHaveLength(carro.letras.length);
    expect(linhas[1].atual).toBe(true);
    expect(dicas.filter((dica) => dica.valor)).toHaveLength(2);
  });

  it("não deixa linha atual quando a partida acabou", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    const { linhas, situacao } = montarJogoDoDia(p, 1, carro, "");
    expect(situacao).toBe(Situacao.Acertou);
    expect(linhas.some((linha) => linha.atual)).toBe(false);
  });

  it("recusa palpites que não valem", () => {
    expect(recusarPalpite("KO", [], 5, catalogo)).toBe(PalpiteRecusado.Incompleto);
    expect(recusarPalpite("FUSCA", ["FUSCA"], 5, catalogo)).toBe(PalpiteRecusado.Repetido);
    expect(recusarPalpite("ZZZZZ", [], 5, catalogo)).toBe(PalpiteRecusado.ForaDaLista);
    expect(recusarPalpite("KOMBI", ["FUSCA"], 5, catalogo)).toBeNull();
  });

  it("digita e apaga dentro do tamanho do nome", () => {
    expect(digitarLetra("GO", "l", 3)).toBe("GOL");
    expect(digitarLetra("GOL", "F", 3)).toBe("GOL");
    expect(apagarLetra("GOL")).toBe("GO");
    expect(["a", "9", "ç", "Shift"].map(ehLetraOuNumero)).toEqual([
      true,
      true,
      false,
      false,
    ]);
  });

  it("escolhe a página certa", () => {
    const base = {
      escolhida: Tela.Jogo,
      viuComoJogar: true,
      situacao: Situacao.Jogando,
      revelando: false,
    };
    expect(telaAtual({ ...base, viuComoJogar: false })).toBe(Tela.ComoJogar);
    expect(telaAtual(base)).toBe(Tela.Jogo);
    const fim = { ...base, situacao: Situacao.Errou };
    expect(telaAtual({ ...fim, revelando: true })).toBe(Tela.Jogo);
    expect(telaAtual(fim)).toBe(Tela.Resultado);
    expect(telaAtual({ ...fim, escolhida: Tela.Garagem })).toBe(Tela.Garagem);
  });

  it("explica cada motivo de recusa", () => {
    const avisos = Object.values(PalpiteRecusado).map((motivo) =>
      avisoDoPalpite(motivo, 5),
    );
    expect(new Set(avisos).size).toBe(avisos.length);
    expect(avisoDoPalpite(PalpiteRecusado.Incompleto, 5)).toContain("5");
  });
});
