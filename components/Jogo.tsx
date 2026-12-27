"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { salvarProgresso, useDia, useProgresso } from "@/lib/armazenamento";
import { carroDoDia, estaNaLista } from "@/lib/carros";
import {
  avaliar,
  CHANCES,
  dicasDoCarro,
  marcasDoTeclado,
  situacaoDaPartida,
} from "@/lib/jogo";
import {
  diasSeguidosAte,
  palpitesDoDia,
  registrarPalpite,
  type Progresso,
} from "@/lib/progresso";
import { ComoJogar } from "./ComoJogar";
import { Dicas } from "./Dicas";
import { Garagem } from "./Garagem";
import { Icone } from "./Icones";
import { Placa } from "./Placa";
import { Resultado } from "./Resultado";
import { Sequencias } from "./Sequencias";
import { Teclado } from "./Teclado";

/** Tempo para ver as cores do último palpite antes do resultado. */
const ESPERA_DO_RESULTADO = 1800;

export function Jogo() {
  const progresso = useProgresso();
  const dia = useDia();

  if (!progresso || dia === null) {
    return (
      <main className="mx-auto max-w-[480px] px-4 py-3">
        <h1 className="font-placa text-[26px] font-bold">Entusiasta</h1>
        <p className="font-medium">Um carro por dia, uma dica e 5 chances.</p>
      </main>
    );
  }

  // A chave zera o que estava sendo digitado quando o dia vira.
  return <Desafio key={dia} progresso={progresso} dia={dia} />;
}

function Desafio({ progresso, dia }: { progresso: Progresso; dia: number }) {
  const carro = carroDoDia(dia);
  const resposta = carro.letras;
  const palpites = palpitesDoDia(progresso, dia);
  const situacao = situacaoDaPartida(palpites, resposta);

  const [tela, setTela] = useState<"jogo" | "garagem" | "ajuda">("jogo");
  const [digitado, setDigitado] = useState("");
  const [aviso, setAviso] = useState<{ texto: string; vez: number } | null>(
    null,
  );
  const [chutouAgora, setChutouAgora] = useState(false);
  const [esperando, setEsperando] = useState(false);

  useEffect(() => {
    if (!esperando) return;
    const espera = setTimeout(() => setEsperando(false), ESPERA_DO_RESULTADO);
    return () => clearTimeout(espera);
  }, [esperando]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tela, esperando]);

  const jogando =
    situacao === "jogando" && tela === "jogo" && progresso.viuComoJogar;

  function avisar(texto: string) {
    setAviso((anterior) => ({ texto, vez: (anterior?.vez ?? 0) + 1 }));
  }

  function digitar(letra: string) {
    if (!jogando) return;
    setAviso(null);
    setDigitado((atual) =>
      atual.length < resposta.length ? atual + letra : atual,
    );
  }

  function apagar() {
    if (!jogando) return;
    setAviso(null);
    setDigitado((atual) => atual.slice(0, -1));
  }

  function chutar() {
    if (!jogando) return;
    if (digitado.length < resposta.length) {
      avisar(`Faltam letras: o nome tem ${resposta.length}.`);
      return;
    }
    if (palpites.includes(digitado)) {
      avisar("Você já chutou esse carro.");
      return;
    }
    if (!estaNaLista(digitado)) {
      avisar("Esse carro não está na lista. Você não perdeu a chance.");
      return;
    }
    const novo = registrarPalpite(progresso, dia, digitado);
    salvarProgresso(novo);
    setDigitado("");
    setAviso(null);
    setChutouAgora(true);
    if (
      situacaoDaPartida(palpitesDoDia(novo, dia), resposta) !== "jogando"
    ) {
      setEsperando(true);
    }
  }

  const aoTeclar = useEffectEvent((evento: KeyboardEvent) => {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
    const botao =
      evento.target instanceof Element ? evento.target.closest("button") : null;
    if (evento.key === "Enter") {
      if (botao && !botao.closest("[data-teclado]")) return;
      evento.preventDefault();
      if (!evento.repeat) chutar();
    } else if (evento.key === "Backspace") {
      apagar();
    } else if (/^[a-z0-9]$/i.test(evento.key)) {
      digitar(evento.key.toUpperCase());
    }
  });

  useEffect(() => {
    const ouvir = (evento: KeyboardEvent) => aoTeclar(evento);
    window.addEventListener("keydown", ouvir);
    return () => window.removeEventListener("keydown", ouvir);
  }, []);

  if (!progresso.viuComoJogar || tela === "ajuda") {
    return (
      <ComoJogar
        aoJogar={() => {
          if (!progresso.viuComoJogar) {
            salvarProgresso({ ...progresso, viuComoJogar: true });
          }
          setTela("jogo");
        }}
      />
    );
  }

  if (tela === "garagem") {
    return (
      <Garagem
        progresso={progresso}
        dia={dia}
        aoVoltar={() => {
          setChutouAgora(false);
          setTela("jogo");
        }}
      />
    );
  }

  const dias = diasSeguidosAte(progresso, dia);

  if (situacao !== "jogando" && !esperando) {
    return (
      <Resultado
        carro={carro}
        dados={{
          dia,
          palpites,
          resposta,
          diasSeguidos: dias,
          recordeAcertos: progresso.recordeAcertos,
        }}
        carrosNaGaragem={progresso.garagem.length}
        aoVerGaragem={() => setTela("garagem")}
      />
    );
  }

  const erros = palpites.filter((palpite) => palpite !== resposta).length;
  const sequencias = (
    <Sequencias dias={dias} recordeAcertos={progresso.recordeAcertos} />
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <p
        role="status"
        className="fixed inset-x-4 top-3 z-10 mx-auto w-fit rounded-lg bg-tinta px-4 py-2.5 text-center text-base leading-5 font-semibold text-balance text-white empty:hidden"
      >
        {aviso?.texto}
      </p>
      <header className="flex h-12 items-center justify-between pr-1.5 pl-4 lg:h-[72px] lg:px-8">
        <h1 className="font-placa text-[26px] font-bold lg:text-[32px]">
          Entusiasta
        </h1>
        <nav className="flex lg:gap-6">
          <button
            type="button"
            onClick={() => setTela("ajuda")}
            className="flex h-11 min-w-11 items-center justify-center gap-2 font-placa text-xl font-bold"
          >
            <Icone nome="ajuda" />
            <span className="max-lg:sr-only">Como jogar</span>
          </button>
          <button
            type="button"
            onClick={() => setTela("garagem")}
            className="flex h-11 min-w-11 items-center justify-center gap-2 font-placa text-xl font-bold"
          >
            <Icone nome="garagem" />
            <span className="max-lg:sr-only">Garagem</span>
          </button>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between gap-2.5 px-2 pb-3 lg:max-w-[1120px] lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:pb-8">
        <section className="flex flex-col gap-3 px-2 lg:max-w-[500px] lg:flex-1 lg:gap-7">
          <div className="lg:hidden">{sequencias}</div>
          <h2 className="text-xl leading-[25px] font-semibold text-pretty lg:font-placa lg:text-[46px] lg:leading-[50px] lg:font-bold">
            {carro.dica}
          </h2>
          <Dicas dicas={dicasDoCarro(carro, erros)} />
          <div className="max-lg:hidden">{sequencias}</div>
        </section>

        <div className="flex flex-1 flex-col justify-between gap-2.5 lg:max-w-[420px] lg:flex-none lg:basis-[420px] lg:gap-4">
          <section aria-label="Palpites" className="flex flex-col gap-1.5 px-2">
            {Array.from({ length: CHANCES }, (_, i) => {
              const palpite = palpites[i];
              const atual = situacao === "jogando" && i === palpites.length;
              return (
                <Placa
                  key={atual ? `${i}-${aviso?.vez ?? 0}` : i}
                  letras={palpite ?? (atual ? digitado : "")}
                  tamanho={resposta.length}
                  marcas={palpite ? avaliar(palpite, resposta) : undefined}
                  faixa={`${i + 1}ª CHANCE`}
                  apagada={!palpite && !atual}
                  revelar={chutouAgora && i === palpites.length - 1}
                  tremer={atual && aviso !== null}
                />
              );
            })}
          </section>
          <Teclado
            marcas={marcasDoTeclado(palpites, resposta)}
            aoDigitar={digitar}
            aoApagar={apagar}
            aoChutar={chutar}
          />
        </div>
      </main>
    </div>
  );
}
