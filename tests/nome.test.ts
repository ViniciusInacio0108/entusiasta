import { describe, expect, it } from "vitest";
import { Separador } from "@/dominio/enums";
import { letrasDoNome, nomeNaPlaca, separadoresDoNome } from "@/dominio/nome";

describe("nome", () => {
  it("tira acento, espaço e hífen do que se digita", () => {
    expect(letrasDoNome("Karmann-Ghia")).toBe("KARMANNGHIA");
    expect(letrasDoNome("Brasília")).toBe("BRASILIA");
    expect(nomeNaPlaca("Aero Willys")).toBe("AERO WILLYS");
  });

  it("diz antes de qual letra vem a separação", () => {
    const { Espaco, Hifen } = Separador;
    const _ = undefined;
    expect(separadoresDoNome("Bel Air")).toEqual([_, _, _, Espaco, _, _]);
    expect(separadoresDoNome("E-Type")).toEqual([_, Hifen, _, _, _]);
    expect(separadoresDoNome("Uno")).toEqual([_, _, _]);
  });
});
