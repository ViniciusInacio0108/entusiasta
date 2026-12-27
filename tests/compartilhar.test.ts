import { afterEach, describe, expect, it, vi } from "vitest";
import { compartilhar } from "@/externo/compartilhar";
import { Compartilhamento } from "@/dominio/enums";

function navegador({
  celular,
  share,
  writeText = vi.fn().mockResolvedValue(undefined),
}: {
  celular: boolean;
  share?: () => Promise<void>;
  writeText?: () => Promise<void>;
}) {
  vi.stubGlobal("window", { matchMedia: () => ({ matches: celular }) });
  vi.stubGlobal("navigator", { share, clipboard: { writeText } });
  return writeText;
}

afterEach(() => vi.unstubAllGlobals());

describe("compartilhar", () => {
  it("no celular, abre o menu e não copia", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const copiar = navegador({ celular: true, share });
    expect(await compartilhar("oi")).toBe(Compartilhamento.Enviado);
    expect(share).toHaveBeenCalledWith({ text: "oi" });
    expect(copiar).not.toHaveBeenCalled();
  });

  it("não copia quando a pessoa fecha o menu", async () => {
    const share = vi.fn().mockRejectedValue(new DOMException("", "AbortError"));
    const copiar = navegador({ celular: true, share });
    expect(await compartilhar("oi")).toBe(Compartilhamento.Enviado);
    expect(copiar).not.toHaveBeenCalled();
  });

  it("copia quando o menu falha", async () => {
    const share = vi.fn().mockRejectedValue(new Error("falhou"));
    navegador({ celular: true, share });
    expect(await compartilhar("oi")).toBe(Compartilhamento.Copiado);
  });

  it("no computador, copia direto", async () => {
    const share = vi.fn();
    const copiar = navegador({ celular: false, share });
    expect(await compartilhar("oi")).toBe(Compartilhamento.Copiado);
    expect(copiar).toHaveBeenCalledWith("oi");
    expect(share).not.toHaveBeenCalled();
  });

  it("avisa quando não consegue copiar", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("bloqueado"));
    navegador({ celular: false, writeText });
    expect(await compartilhar("oi")).toBe(Compartilhamento.Falhou);
  });
});
