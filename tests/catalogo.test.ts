import { describe, expect, it } from "vitest";
import { criarCatalogo } from "@/dominio/catalogo";
import { carroPorId } from "./apoio";

const uno = carroPorId("uno")!;

describe("catálogo", () => {
  it("funciona com dados de qualquer origem", () => {
    const catalogo = criarCatalogo({ carros: [uno], calendario: ["uno"] });
    expect(catalogo.totalDeCarros).toBe(1);
    expect(catalogo.carroDoDia(40)).toBe(uno);
    expect(catalogo.carroPorId("kombi")).toBeUndefined();
    expect(catalogo.estaNaLista("KOMBI")).toBe(false);
  });

  it("recusa calendário vazio ou com carro que não existe", () => {
    expect(() => criarCatalogo({ carros: [uno], calendario: [] })).toThrow("vazio");
    expect(() => criarCatalogo({ carros: [uno], calendario: ["x"] })).toThrow("x");
  });
});
