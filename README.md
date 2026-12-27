# Entusiasta

Aplicação para quem gosta realmente de carros se divertir um pouco.

Todo dia tem um carro novo, igual para todo mundo. O jogador começa com uma
dica e tem 5 chances de acertar o nome. Cada erro libera mais uma dica, e cada
acerto coloca o carro na garagem.

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Depois, abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm test` | Testa as regras do jogo |
| `npm run lint` | Confere o código |
| `npm run build` | Gera o site estático na pasta `out/` |

## Onde fica cada coisa

- `dados/carros.json`: os carros, com dicas e curiosidade. A origem é a planilha
  "Carros do jogo de letras".
- `dados/calendario.json`: a ordem dos carros. **Coloque carros novos no fim**,
  para não mudar os dias que já passaram.
- `regras/`: as regras de negócio, sem nada de interface. Cada página tem o seu
  arquivo: `como-jogar.ts`, `jogo-do-dia.ts`, `resultado.ts` e `garagem.ts`. O que
  elas têm em comum fica em `partida.ts` e `progresso.ts`.
- `components/`: a interface. Recebe os dados prontos e só desenha.
- `hooks/useDesafio.ts`: liga as regras ao que a pessoa digita e toca.
- `lib/enums.ts`: todos os enums.
- `lib/cores.ts`: as cores dos desenhos. As cores da interface têm nome no
  `@theme` de `app/globals.css`. O lint recusa cor ou comparação com texto solto.
- `lib/dia.ts`: `DIA_INICIAL` é a data do desafio nº 1. Ajuste no lançamento.
- `lib/desenhos.ts`: um desenho por categoria e os 20 ícones personalizados.
- `tests/`: os testes.

## Regras

- O dia vira à meia-noite de Brasília.
- Os dias seguidos contam mesmo quando o jogador erra.
- O estepe cobre um dia sem jogar. O jogador começa com um e ganha outro a cada
  7 dias seguidos, guardando no máximo um.
- Os acertos seguidos voltam a zero no erro, mas o recorde fica.
- Níveis: Aprendiz, Motorista (5 carros), Piloto (20) e Lenda (60).

O progresso fica só no navegador, então some se a pessoa limpar os dados ou
trocar de aparelho.
