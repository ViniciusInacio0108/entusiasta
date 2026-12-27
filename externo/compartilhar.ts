import { Compartilhamento } from "@/dominio/enums";

/** Erros do navegador que tratamos. Os valores são os de DOMException.name. */
enum ErroDoNavegador {
  Cancelado = "AbortError",
}

/** No celular abre o menu de compartilhar. No computador copia o texto. */
export async function compartilhar(texto: string): Promise<Compartilhamento> {
  const noCelular = window.matchMedia("(pointer: coarse)").matches;
  if (noCelular && navigator.share) {
    try {
      await navigator.share({ text: texto });
      return Compartilhamento.Enviado;
    } catch (erro) {
      // A pessoa fechou o menu: não há o que avisar.
      const cancelou =
        erro instanceof DOMException &&
        erro.name === ErroDoNavegador.Cancelado;
      if (cancelou) {
        return Compartilhamento.Enviado;
      }
    }
  }
  try {
    await navigator.clipboard.writeText(texto);
    return Compartilhamento.Copiado;
  } catch {
    return Compartilhamento.Falhou;
  }
}
