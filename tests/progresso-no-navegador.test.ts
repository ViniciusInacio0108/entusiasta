// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { CHAVE, progressoNoNavegador } from "@/externo/progresso-no-navegador";
import { acertar } from "./apoio";

const { carregar, salvar, observar } = progressoNoNavegador;

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("progresso no navegador", () => {
  it("devolve o que foi salvo", async () => {
    const progresso = acertar(PROGRESSO_INICIAL, 1);
    await salvar(progresso);
    expect(await carregar()).toEqual(progresso);
  });

  it("começa do zero sem nada salvo ou com texto estragado", async () => {
    expect(await carregar()).toEqual(PROGRESSO_INICIAL);
    localStorage.setItem(CHAVE, "{quebrado");
    expect(await carregar()).toEqual(PROGRESSO_INICIAL);
  });

  it("não quebra quando o navegador bloqueia o armazenamento", async () => {
    const bloquear = () => {
      throw new DOMException("bloqueado", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(bloquear);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(bloquear);
    await expect(salvar(PROGRESSO_INICIAL)).resolves.toBeUndefined();
    expect(await carregar()).toEqual(PROGRESSO_INICIAL);
  });

  it("avisa quando outra aba mexe no progresso, até parar", () => {
    const aoMudar = vi.fn();
    const mudar = (key: string | null) =>
      window.dispatchEvent(new StorageEvent("storage", { key }));
    const parar = observar(aoMudar);

    mudar("outra-chave");
    expect(aoMudar).not.toHaveBeenCalled();
    mudar(CHAVE);
    mudar(null);
    expect(aoMudar).toHaveBeenCalledTimes(2);

    parar();
    mudar(CHAVE);
    expect(aoMudar).toHaveBeenCalledTimes(2);
  });
});
