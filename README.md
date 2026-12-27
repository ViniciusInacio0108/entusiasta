# Entusiasta

Aplicação para quem gosta realmente de carros se divertir um pouco.

Todo dia tem um carro novo, igual para todo mundo. O jogador começa com uma
dica e a carroceria, e tem 5 chances de acertar o nome. Os três primeiros erros
liberam a década, o país e a marca. Cada acerto coloca o carro na garagem.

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

## Pular carros para testar

No `npm run dev` aparece no topo uma barra com dois botões. "Próximo carro" avança
um dia, sem esperar a meia-noite, e "Zerar tudo" apaga o progresso e volta para
hoje.

Para ter a barra também no site de STG, defina a variável `AMBIENTE=stg` só no
build dele. **Não a defina em produção.** Sem ela, o build não leva o código da
barra.

## Onde fica cada coisa

- `dados/carros.json`: os carros, com dicas e curiosidade. A origem é a planilha
  "Carros do jogo de letras".
- `dados/fora-do-jogo.json`: carros guardados que o jogo não usa. Para um deles
  voltar, mova para `carros.json` e coloque o id no fim do calendário. As vans também
  precisam da categoria e do desenho, que saíram do código no mesmo commit da
  Kombi.
- `dados/palpites.json`: outros carros que existem, separados por marca. Valem
  como palpite e colorem as letras, mas nunca são a resposta. Para aceitar mais
  um, basta escrever o nome aqui.
- `dados/calendario.json`: a ordem dos carros. **Coloque carros novos no fim**,
  para não mudar os dias que já passaram.
- `dominio/`: o jogo em si, sem interface, navegador ou banco de dados.
  - `regras/`: as regras de negócio. Cada página tem o seu arquivo:
    `como-jogar.ts`, `jogo-do-dia.ts`, `resultado.ts` e `garagem.ts`. O que elas
    têm em comum fica em `partida.ts` e `progresso.ts`.
  - `portas.ts`: o que o jogo precisa de fora, como carregar os carros e salvar
    o progresso.
  - `enums.ts`: os enums do jogo.
  - `dia.ts`: `DIA_INICIAL` é a data do desafio nº 1. Ajuste no lançamento.
- `externo/`: atende às portas. Hoje lê os arquivos JSON e guarda o progresso no
  navegador.
  O dia vem de `relogio-de-brasilia.ts`, e `relogio-de-teste.ts` só é usado pela
  barra de teste, que fica em `app/teste/`.
- `components/`: a interface. Recebe os dados prontos e só desenha.
  - `celular/` e `computador/`: as páginas de cada versão.
  - `comuns/`: as peças que as duas usam, como a placa e o teclado.
  - `paginas.ts`: o que toda versão precisa ter.
  - `Jogo.tsx`: escolhe a página e a versão. A de computador vale a partir de
    1024 px de largura.
- `hooks/`: carregam os dados e ligam as regras ao que a pessoa digita e toca.
- `lib/`: apoio da interface, com os desenhos (`desenhos.ts`), as cores deles
  (`cores.ts`) e os enums visuais. As cores das telas têm nome no `@theme` de
  `app/globals.css`.
- `tests/`: os testes.

O lint recusa cor ou comparação com texto solto, e também que o domínio ou a
interface importem algo de `externo/` ou `dados/`.

## Trocar a fonte de dados

1. Crie em `externo/` um arquivo que atenda a `FonteDeCarros` ou a
   `RepositorioDeProgresso`, de `dominio/portas.ts`.
2. Troque a linha correspondente em `externo/index.ts`.

`tests/troca-de-fonte.test.tsx` joga uma partida inteira com um backend de
mentira e serve de exemplo.

## Regras

- Palpite que não é um carro conhecido não gasta a chance.
- Nomes compostos mostram onde fica o espaço ou o hífen, que não conta como letra.
- O dia vira à meia-noite de Brasília.
- Os dias seguidos contam mesmo quando o jogador erra.
- O estepe cobre um dia sem jogar. O jogador começa com um e ganha outro a cada
  7 dias seguidos, guardando no máximo um.
- Os acertos seguidos voltam a zero no erro, mas o recorde fica.
- Níveis: Aprendiz, Motorista (5 carros), Piloto (20) e Lenda (60).

O progresso fica só no navegador, então some se a pessoa limpar os dados ou
trocar de aparelho.
