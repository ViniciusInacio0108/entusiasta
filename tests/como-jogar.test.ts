import { describe, expect, it } from "vitest";
import { Marca } from "@/dominio/enums";
import { EXEMPLOS, marcarComoVisto } from "@/dominio/regras/como-jogar";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";

describe("como jogar", () => {
  it("explica cada marca uma vez, na letra colorida", () => {
    const marcas = EXEMPLOS.map(({ letras, marcas, texto }) => {
      const posicao = marcas.findIndex((marca) => marca !== undefined);
      expect(texto.letra).toBe(letras[posicao]);
      return marcas[posicao];
    });
    expect(marcas).toEqual(Object.values(Marca));
  });

  it("não abre sozinha depois da primeira visita", () => {
    const visto = marcarComoVisto(PROGRESSO_INICIAL);
    expect(visto.viuComoJogar).toBe(true);
    expect(marcarComoVisto(visto)).toBe(visto);
  });
});
