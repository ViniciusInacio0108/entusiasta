import { describe, expect, it } from "vitest";
import { Compartilhamento, EstadoDoDesenho } from "@/dominio/enums";
import { PROGRESSO_INICIAL, type Progresso } from "@/dominio/regras/progresso";
import {
  AVISO_DO_COMPARTILHAMENTO,
  montarResultado,
  textoParaCompartilhar,
} from "@/dominio/regras/resultado";
import { CARROS, carroPorId, catalogo } from "./apoio";

const kombi = carroPorId("kombi")!;

const progresso = (palpites: string[]): Progresso => ({
  ...PROGRESSO_INICIAL,
  partida: { dia: 27, palpites },
  ultimoDia: 27,
  diasSeguidos: 12,
  recordeAcertos: 8,
});

describe("resultado", () => {
  it("mostra em qual chance acertou", () => {
    const titulo = (palpites: string[]) =>
      montarResultado(progresso(palpites), 27, kombi, catalogo).titulo;
    expect(titulo(["KOMBI"])).toBe("Acertou de primeira!");
    expect(titulo(["MONZA", "KOMBI"])).toBe("Acertou na 2ª chance");
    expect(titulo(Array(5).fill("MONZA"))).toBe("Não foi dessa vez");
  });

  it("compartilha sem revelar o carro", () => {
    const resultado = montarResultado(progresso(["MONZA", "KOMBI"]), 27, kombi, catalogo);
    expect(textoParaCompartilhar(resultado, "https://exemplo.com")).toBe(
      "Entusiasta nº 27\nAcertei na 2ª de 5\n12 dias, recorde de 8 acertos\n\n🟨🟩⬛⬛⬛\n🟩🟩🟩🟩🟩\n\nhttps://exemplo.com",
    );
  });

  it("no erro, esconde a marca e mantém as sequências", () => {
    const resultado = montarResultado(
      progresso(Array(5).fill("MONZA")),
      27,
      kombi,
      catalogo,
    );
    expect(resultado).toMatchObject({
      acertou: false,
      estadoDoDesenho: EstadoDoDesenho.Apagado,
      faixa: "O CARRO ERA",
      diasSeguidos: 12,
      recordeAcertos: 8,
    });
    expect(resultado.resumo[1]).toBe("Não acertei hoje");
    expect(resultado.emojis).toHaveLength(5);
  });

  it("nunca escreve o nome do carro no texto compartilhado", () => {
    for (const carro of CARROS) {
      const resultado = montarResultado(progresso([carro.letras]), 27, carro, catalogo);
      const texto = textoParaCompartilhar(resultado, "");
      expect(texto).not.toContain(carro.nome);
      expect(texto).not.toContain(carro.letras);
    }
  });

  it("só avisa quando copiou ou falhou", () => {
    expect(AVISO_DO_COMPARTILHAMENTO[Compartilhamento.Enviado]).toBeNull();
    expect(AVISO_DO_COMPARTILHAMENTO[Compartilhamento.Copiado]).toContain("copiado");
    expect(AVISO_DO_COMPARTILHAMENTO[Compartilhamento.Falhou]).toContain("Não deu");
  });
});
