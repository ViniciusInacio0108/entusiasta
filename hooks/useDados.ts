import { useEffect, useState } from "react";
import { criarCatalogo, type Catalogo } from "@/dominio/catalogo";
import type { Servicos } from "@/dominio/portas";
import type { Progresso } from "@/dominio/regras/progresso";

/** Carrega o catálogo e o progresso, sem saber de onde eles vêm. */
export function useDados({
  carros,
  progresso: repositorio,
}: Pick<Servicos, "carros" | "progresso">) {
  const [catalogo, setCatalogo] = useState<Catalogo | null>(null);
  const [progresso, setProgresso] = useState<Progresso | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      try {
        const [dados, salvo] = await Promise.all([
          carros.carregar(),
          repositorio.carregar(),
        ]);
        const novo = criarCatalogo(dados);
        if (!ativo) return;
        setCatalogo(novo);
        setProgresso(salvo);
      } catch (erro) {
        console.error(erro);
        if (ativo) setFalhou(true);
      }
    }

    async function recarregarProgresso() {
      try {
        const salvo = await repositorio.carregar();
        if (ativo) setProgresso(salvo);
      } catch (erro) {
        // O jogo segue com o que já tem na tela.
        console.error(erro);
      }
    }

    void carregar();
    const parar = repositorio.observar(() => void recarregarProgresso());
    return () => {
      ativo = false;
      parar();
    };
  }, [carros, repositorio, tentativa]);

  function salvar(novo: Progresso) {
    setProgresso(novo);
    void repositorio.salvar(novo);
  }

  function tentarDeNovo() {
    setFalhou(false);
    setTentativa((anterior) => anterior + 1);
  }

  return { catalogo, progresso, falhou, salvar, tentarDeNovo };
}
