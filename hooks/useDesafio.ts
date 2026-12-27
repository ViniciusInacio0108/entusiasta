"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { salvarProgresso } from "@/lib/armazenamento";
import type { Carro } from "@/lib/carros";
import { Situacao, Tecla, Tela } from "@/lib/enums";
import { marcarComoVisto } from "@/regras/como-jogar";
import {
  apagarLetra,
  avisoDoPalpite,
  digitarLetra,
  ehLetraOuNumero,
  montarJogoDoDia,
  recusarPalpite,
  telaAtual,
} from "@/regras/jogo-do-dia";
import { situacaoDaPartida } from "@/regras/partida";
import {
  palpitesDoDia,
  registrarPalpite,
  type Progresso,
} from "@/regras/progresso";

/** Tempo para ver as cores do último palpite antes do resultado. */
const ESPERA_DO_RESULTADO = 1800;

/** Um botão da página que não é tecla do jogo. */
function estaEmOutroBotao(alvo: EventTarget | null): boolean {
  if (!(alvo instanceof HTMLButtonElement)) return false;
  return alvo.closest<HTMLElement>("div[data-teclado]") === null;
}

/** Liga as regras ao que a pessoa faz na tela: digitar, chutar e navegar. */
export function useDesafio(progresso: Progresso, dia: number, carro: Carro) {
  const [escolhida, setEscolhida] = useState(Tela.Jogo);
  const [digitado, setDigitado] = useState("");
  const [aviso, setAviso] = useState<{ texto: string; vez: number } | null>(
    null,
  );
  const [chutouAgora, setChutouAgora] = useState(false);
  const [revelando, setRevelando] = useState(false);

  const jogo = montarJogoDoDia(progresso, dia, carro, digitado);
  const tela = telaAtual({
    escolhida,
    viuComoJogar: progresso.viuComoJogar,
    situacao: jogo.situacao,
    revelando,
  });
  const podeJogar = tela === Tela.Jogo && jogo.situacao === Situacao.Jogando;

  useEffect(() => {
    if (!revelando) return;
    const espera = setTimeout(() => setRevelando(false), ESPERA_DO_RESULTADO);
    return () => clearTimeout(espera);
  }, [revelando]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tela]);

  function digitar(letra: string) {
    if (!podeJogar) return;
    setAviso(null);
    setDigitado((atual) => digitarLetra(atual, letra, jogo.tamanho));
  }

  function apagar() {
    if (!podeJogar) return;
    setAviso(null);
    setDigitado(apagarLetra);
  }

  function chutar() {
    if (!podeJogar) return;

    const palpites = palpitesDoDia(progresso, dia);
    const motivo = recusarPalpite(digitado, palpites, jogo.tamanho);
    if (motivo) {
      const texto = avisoDoPalpite(motivo, jogo.tamanho);
      setAviso((anterior) => ({ texto, vez: (anterior?.vez ?? 0) + 1 }));
      return;
    }

    const novo = registrarPalpite(progresso, dia, digitado);
    const situacao = situacaoDaPartida(palpitesDoDia(novo, dia), carro.letras);
    salvarProgresso(novo);
    setDigitado("");
    setAviso(null);
    setChutouAgora(true);
    setRevelando(situacao !== Situacao.Jogando);
  }

  function irPara(destino: Tela) {
    if (tela === Tela.ComoJogar) salvarProgresso(marcarComoVisto(progresso));
    setChutouAgora(false);
    setEscolhida(destino);
  }

  const aoTeclar = useEffectEvent((evento: KeyboardEvent) => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;

    if (evento.key === Tecla.Chutar) {
      // Enter em um botão fora do teclado do jogo aciona o próprio botão.
      if (estaEmOutroBotao(evento.target)) return;
      evento.preventDefault();
      if (!evento.repeat) chutar();
    } else if (evento.key === Tecla.Apagar) {
      apagar();
    } else if (ehLetraOuNumero(evento.key)) {
      digitar(evento.key);
    }
  });

  useEffect(() => {
    const ouvir = (evento: KeyboardEvent) => aoTeclar(evento);
    window.addEventListener("keydown", ouvir);
    return () => window.removeEventListener("keydown", ouvir);
  }, []);

  return { tela, jogo, aviso, chutouAgora, digitar, apagar, chutar, irPara };
}
