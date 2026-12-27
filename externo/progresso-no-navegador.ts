import type { RepositorioDeProgresso } from "@/dominio/portas";
import { PROGRESSO_INICIAL, validarProgresso } from "@/dominio/regras/progresso";

export const CHAVE = "entusiasta:progresso";

/** Guarda o progresso no localStorage, só neste aparelho. */
export const progressoNoNavegador: RepositorioDeProgresso = {
  async carregar() {
    try {
      return validarProgresso(JSON.parse(localStorage.getItem(CHAVE) ?? "null"));
    } catch {
      // Texto estragado ou navegador sem armazenamento: começa do zero.
      return PROGRESSO_INICIAL;
    }
  },

  async salvar(progresso) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(progresso));
    } catch {
      // Sem espaço ou sem permissão: segue só na memória.
    }
  },

  observar(aoMudar) {
    const outraAba = (evento: StorageEvent) => {
      // A chave é null quando a pessoa limpa tudo.
      if (evento.key === CHAVE || evento.key === null) aoMudar();
    };
    window.addEventListener("storage", outraAba);
    return () => window.removeEventListener("storage", outraAba);
  },
};
