# Cenários e ciclo dia/noite no mundo pixel

## Intenção

O mundo pixel hoje é uma única ilha (a "vila") sempre à noite. O Guilherme quer:

1. Manter a vila atual como cenário simples.
2. Um segundo cenário: uma cidade.
3. Efeito de dia e noite no mundo pixel.

O objetivo é dar mais vida e variedade ao portfólio sem perder nenhum conteúdo: os 7 lugares (Sobre, Stack, Contato e os 4 projetos), PT/EN, monstrinhos, diálogos e o modo leitura continuam iguais.

## Objetivos

- Alternar entre vila e cidade por um botão na barra de cima (só no modo pixel), com a cortina pixel que já existe.
- Cidade com layout novo de quarteirões, mapa próprio e maior que o da vila.
- Dia e noite com botão sol/lua, transição suave, padrão noite, escolha salva.
- Interface inteira (HUD, menu, diálogos) acompanha o tema claro de dia.
- Mesmo estado `time` do modo leitura (um botão, uma escolha salva).

## Não objetivos

- Ciclo automático do tempo (só botão manual com transição suave).
- Seguir o horário real do visitante.
- Mudar conteúdo, textos dos diálogos ou o modo leitura.
- Mais de dois cenários agora (mas o desenho deve permitir um terceiro depois).

## Anti-objetivos

- Duplicar o código de movimento/câmera em dois componentes.
- Piorar a performance: o loop de animação não pode criar elementos novos por quadro além do que já existe (a poeira), e os efeitos novos usam CSS (opacidade, transform).
- Legibilidade ruim de dia: texto claro sobre fundo claro.
- Ignorar `prefers-reduced-motion`: carros, vagalumes, nuvens e transições devem parar ou ficar estáticos.

## Restrições (regras do projeto)

- React + TypeScript + Emotion, sem comentários no código, código legível por júnior, nada desnecessário, pouco texto na tela.
- Textos novos em PT e EN em `src/data/content.ts`.
- Cores de natureza fixas; o destaque (accent) continua colorindo monstrinhos, telhados e toldos.
- Dados no padrão atual: `src/data/*.ts`.

## Abordagens consideradas

- **A. Um motor, cenas como dados (escolhida).** `scenes.ts` descreve cada cena; `World.tsx` lê a cena ativa; camada `Atmosphere` separada para dia/noite. Pouca duplicação, fácil adicionar outra cena. Custo: dividir o `World.tsx` (765 linhas) em partes menores.
- **B. Dois componentes de mundo.** Liberdade total por cena, mas movimento, câmera e toque duplicados. Descartada.

## Design

### Dados: cenas

Novo `src/data/scenes.ts` exporta `scenes: Record<SceneId, Scene>` com `SceneId = 'village' | 'city'`. Cada `Scene` tem:

- `world` (largura, altura, margem) e `start`.
- `places`: posição, ícone, tipo de prédio e matiz de cada um dos 7 lugares.
- `roads`, `scenery`, `npcs`, e opcionalmente `pond`/`plaza`, `cars`.
- `ground`: aparência do chão (cor, padrão de pontos) e `roadStyle` (`dirt` | `asphalt`).

O que hoje está em `places.ts` (world, start, places, roads, pond, npcs, scenery) vira a cena `village`, sem mudar valores. `getDoor`, `getGuardian`, `getLabel` continuam em `places.ts` ou vão para um arquivo comum; os tipos `PlaceId`/`Place` continuam.

### Cidade

- Mapa maior que a vila, sugestão 2400x1500 (ajustar ao desenhar), grade de ruas com quarteirões.
- Ruas de asfalto escuro com faixa tracejada, faixas de pedestre nos cruzamentos e calçadas claras nas bordas.
- Os 7 lugares em quarteirões com prédios novos em `sprites.ts`: casa/apartamento (Sobre), oficina/galpão tech (Stack), correio (Contato) e 4 fachadas de loja/escritório para os projetos, todos usando o accent nos toldos e letreiros como na vila.
- Praça central com fonte e árvores no lugar da lagoa, com bancos.
- Postes de luz ao longo das calçadas (acendem à noite).
- Carros pixel andando pelas ruas em linha reta (ida e volta), cor derivada do accent e cores neutras. Faróis acesos à noite. Só decoração: sem colisão com o jogador.
- Os mesmos NPCs (monstrinhos) de pé nas calçadas, com os mesmos balões de fala.
- Novos sprites de natureza/objetos urbanos: poste, banco, fonte, carro, arbusto de canteiro.

### Troca de cenário

- Estado `sceneId` em `App.tsx` (padrão `village`), salvo em `localStorage` (`scene`).
- `Toolbar` ganha um botão (ícone de prédio/árvore) visível só no modo pixel com monstrinho escolhido, que troca de cena usando `withCurtain`.
- Ao trocar, o `World` remonta (`key={sceneId}`) e o jogador nasce no `start` da nova cena. `aria-label`/`title` em PT e EN.

### Dia e noite

- Reaproveita `time` e `toggleTime` do `ThemeProvider`. O botão sol/lua da `Toolbar` aparece nos dois modos.
- `GlobalStyle`: novas variáveis para o modo pixel de dia (`:root[data-mode='pixel'][data-time='day']`), no mesmo espírito do modo leitura (fundo, superfícies, texto, bordas claras).
- Transição suave: `transition` de cores nas variáveis e uma camada de tinta na cena com opacidade animada (~1s).
- Novo `Atmosphere.tsx` renderizado dentro do `World`, com camadas controladas por `data-time`:
  - **Noite:** filtro azul-escuro sobre o mapa, vinheta mais forte, estrelas e lua no fundo (as estrelas atuais continuam, com a lua adicionada), janelas dos prédios e postes acesos com brilho na cor do accent, vagalumes na vila (poucos, animados em CSS), halo de luz em volta do monstrinho do jogador, faróis dos carros na cidade.
  - **Dia:** céu azul no fundo (no lugar das estrelas), sol, algumas nuvens pixel passando devagar, chão com cores mais claras, sem filtro escuro, vinheta leve.
- Janelas acesas: os sprites de prédio ganham uma cor de "janela" (`y`) que no dia é azul-cinza e na noite amarela/accent via variável CSS `--window`.
- `prefers-reduced-motion`: nuvens, vagalumes e carros ficam parados; a transição vira instantânea.

### Estrutura de arquivos

- `src/data/scenes.ts` (novo): cenas vila e cidade.
- `src/data/places.ts`: mantém tipos e helpers; dados movem para a cena.
- `src/data/sprites.ts`: prédios urbanos, objetos urbanos, carro, lua/sol/nuvem, cor de janela.
- `src/components/World.tsx`: lê a cena ativa; extrair partes (chão/estradas/cenário, lugar/prédio, atmosfera) em componentes menores para ficar legível.
- `src/components/Atmosphere.tsx` (novo): camadas de dia/noite.
- `src/components/Toolbar.tsx`: botão de cenário e botão sol/lua nos dois modos.
- `src/App.tsx`: estado de cena, `key` no World.
- `src/GlobalStyle.tsx`: variáveis de dia no modo pixel.
- `src/data/content.ts`: textos novos (nomes das cenas, labels dos botões).

### Cenário padrão e persistência

- Padrão: vila, noite. Cena em `localStorage('scene')`; hora já salva em `localStorage('time')`.

## Verificação

- `npm run build` e lint sem erros.
- Abrir no navegador (Playwright): vila e cidade, de dia e de noite, desktop e mobile (largura ~390): conferir HUD, menu, diálogos legíveis nos dois temas, jogador consegue chegar a todos os 7 lugares nas duas cenas, troca de cena nasce no `start`, sem erros no console.
- Conferir `prefers-reduced-motion` (emulação) parando animações novas.

## Deixado ao implementador

- Medidas exatas do mapa da cidade e posição de cada elemento, desde que os 7 lugares fiquem alcançáveis e o layout legível.
- Paleta exata de céu, filtro noturno e janelas.
- Quantidade de vagalumes, nuvens e carros (poucos, para não pesar).
- Desenho dos novos sprites seguindo o estilo pixel atual.
