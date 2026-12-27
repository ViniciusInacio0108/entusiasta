"use client";

import { useEffect, useEffectEvent, useState } from "react";
import type { Carro } from "@/dominio/carro";
import type { Catalogo } from "@/dominio/catalogo";
import { Situacao, Tela } from "@/dominio/enums";
import { Tecla } from "@/lib/enums";
import { marcarComoVisto } from "@/dominio/regras/como-jogar";
import {
  apagarLetra,
  avisoDoPalpite,
  digitarLetra,
  ehLetraOuNumero,
  montarJogoDoDia,
  recusarPalpite,
  telaAtual,
} from "@/dominio/regras/jogo-do-dia";
import { situacaoDaPartida } from "@/dominio/regras/partida";
import {
  palpitesDoDia,
  registrarPalpite,
  type Progresso,
} from "@/dominio/regras/progresso";

/** Tempo para ver as cores do último palpite antes do resultado. */
const ESPERA_DO_RESULTADO = 1800;

/** Um botão da página que não é tecla do jogo. */
function estaEmOutroBotao(alvo: EventTarget | null): boolean {
  if (!(alvo instanceof HTMLButtonElement)) return false;
  return alvo.closest<HTMLElement>("div[data-teclado]") === null;
}

/** Liga as regras ao que a pessoa faz na tela: digitar, chutar e navegar. */
export function useDesafio({
  progresso,
  salvar,
  dia,
  carro,
  catalogo,
}: {
  progresso: Progresso;
  salvar: (progresso: Progresso) => void;
  dia: number;
  carro: Carro;
  catalogo: Catalogo;
}) {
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
    const motivo = recusarPalpite(digitado, palpites, jogo.tamanho, catalogo);
    if (motivo) {
      const texto = avisoDoPalpite(motivo, jogo.tamanho);
      setAviso((anterior) => ({ texto, vez: (anterior?.vez ?? 0) + 1 }));
      return;
    }

    const novo = registrarPalpite(progresso, dia, carro, digitado);
    const situacao = situacaoDaPartida(palpitesDoDia(novo, dia), carro.letras);
    salvar(novo);
    setDigitado("");
    setAviso(null);
    setChutouAgora(true);
    setRevelando(situacao !== Situacao.Jogando);
  }

  function irPara(destino: Tela) {
    // Solta o botão clicado. No menu do computador ele continua na tela, e o
    // Enter acionaria o menu em vez de chutar.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    if (tela === Tela.ComoJogar) salvar(marcarComoVisto(progresso));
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
    } else if (evento.key === Tecla.Espaco) {
      // Quem digita "bel air" com espaço não rola a página nem repete a tecla.
      if (podeJogar && !estaEmOutroBotao(evento.target)) evento.preventDefault();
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
