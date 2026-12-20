# Cenários e dia/noite no mundo pixel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adicionar uma cidade como segundo cenário do mundo pixel (a vila atual continua) e um ciclo dia/noite com botão, transição suave e interface clara de dia.

**Architecture:** Cenas viram dados em `src/data/scenes.ts`; `World.tsx` recebe a cena ativa por prop e fica dividido em componentes menores (`Ground`, `PlaceBuilding`, `Cars`, `Atmosphere`). Dia/noite reaproveita o `time` do `ThemeProvider` e é aplicado por seletores CSS no atributo `data-time` da raiz, sem estado novo no mundo.

**Tech Stack:** React 19 + TypeScript, Emotion (`@emotion/styled`, `keyframes`), Vite, lucide-react, oxlint.

**Spec:** `docs/superpowers/specs/2026-12-20-cenarios-dia-noite-design.md`

## Global Constraints

- Sem comentários no código; código legível por júnior; nada desnecessário; pouco texto na tela.
- Textos novos em PT e EN em `src/data/content.ts` (mesmas chaves nos dois idiomas).
- Dados em `src/data/*.ts`; cores de natureza fixas; o destaque (`var(--accent)`) colore monstrinhos, telhados, toldos e letreiros.
- Conteúdo, PT/EN, os 7 lugares (`about`, `stack`, `contact`, `fluxo`, `estoque`, `academia`, `filaZero`), diálogos e modo leitura não mudam.
- Padrão: vila, noite. Cena salva em `localStorage('scene')`; hora já salva em `localStorage('time')` (`'night' | 'day'`).
- `prefers-reduced-motion`: nuvens, vagalumes, carros e transições de cor ficam parados/instantâneos (use `@media (prefers-reduced-motion: reduce)` no CSS; para JS use `reduceMotion` de `src/reduceMotion.ts`).
- Não adicionar dependências. Não há executor de testes no projeto: a verificação de cada tarefa é `npm run build` (roda `tsc -b`), `npm run lint` e conferência no navegador.
- Commits terminam com a linha `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

- Trocar de cenário com um diálogo aberto ou tecla pressionada: o mundo remonta, o diálogo fecha e o personagem não fica andando sozinho.
- `localStorage('scene')` ausente ou com valor inválido (`'x'`): abre na vila sem erro.
- Tela pequena (~390px de largura): os 7 lugares continuam alcançáveis pelo menu e por toque nas duas cenas; HUD e menu não se sobrepõem.
- Posições da cidade: início do personagem e as portas (`y + 70`) dos 7 lugares ficam dentro do mapa e fora da fonte/praça; NPCs não nascem em cima da fonte nem dentro de prédios.
- De dia, texto legível em HUD, menu, prompt e diálogos; as telas de entrada e de escolha do monstrinho não mudam de aparência (o tema claro vale só dentro do mundo).

## File Structure

- Create `src/data/scenes.ts`: tipos `SceneId`, `Rect`, `SceneNpc`, `Car`, `Scene` e `scenes` (vila e cidade).
- Modify `src/data/places.ts`: mantém `PlaceId`, `Place`, `allCreatures`, `getDoor`, `getGuardian`, `getLabel`; perde `world`, `start`, `places`, `roads`, `pond`, `npcs`, `scenery`.
- Modify `src/data/sprites.ts`: cor de janela por variável, prédios e objetos urbanos, carro.
- Create `src/components/Ground.tsx`: chão, ruas, faixas, lagoa/praça, cenário.
- Create `src/components/PlaceBuilding.tsx`: um prédio clicável com guardião, marcador e rótulo.
- Create `src/components/Cars.tsx`: carros decorativos.
- Create `src/components/Atmosphere.tsx`: céu, iluminação e vagalumes.
- Modify `src/components/World.tsx`, `Toolbar.tsx`, `src/App.tsx`, `src/GlobalStyle.tsx`, `src/data/content.ts`.

---

### Task 0: Commitar o ajuste de bug e os documentos

**Files:** `src/components/Walker.tsx`, `src/components/World.tsx`, `docs/`

- [ ] **Step 1:** Rodar `git status --short` e confirmar que só aparecem `Walker.tsx`, `World.tsx` e `docs/`.
- [ ] **Step 2: Commit**

```bash
git add src/components/Walker.tsx src/components/World.tsx docs
git commit -m "Corrige tremor dos personagens ao andar e adiciona design de cenários"
```

---

### Task 1: Cenas como dados (vila, sem mudança visual)

**Files:**
- Create: `src/data/scenes.ts`
- Modify: `src/data/places.ts`, `src/components/World.tsx`, `src/App.tsx`

**Interfaces:**
- Produces (`src/data/scenes.ts`):
  - `type SceneId = 'village'` (Task 4 amplia para `'village' | 'city'`)
  - `type Rect = { x: number; y: number; width: number; height: number }`
  - `type SceneNpc = { name: CreatureName; x: number; y: number; range: number; speed: number }`
  - `type Car = { y: number; from: number; to: number; duration: number; delay: number; color: 'accent' | 'white' | 'grey' }`
  - `type Scene = { id: SceneId; world: { width: number; height: number; margin: number }; start: { x: number; y: number }; places: Place[]; roads: Rect[]; crosswalks: Rect[]; pond: Rect | null; plaza: Rect | null; scenery: { type: NatureType; x: number; y: number }[]; npcs: SceneNpc[]; cars: Car[]; roadStyle: 'dirt' | 'asphalt'; ground: 'grass' | 'concrete' }`
  - `const scenes: Record<SceneId, Scene>`
- Produces (`World`): props `{ creature: CreatureName; scene: Scene }`.
- Consumes: `Place`, `PlaceId` from `places.ts` (inalterados).

- [ ] **Step 1:** Criar `scenes.ts` com os tipos acima e a cena `village` copiando **exatamente** os valores de `world`, `start`, `places`, `roads`, `pond`, `npcs` e `scenery` de `places.ts` (incluindo o `...places.map(...)` que gera as ligações das ruas, agora referenciando `places` da própria cena). Campos novos da vila: `crosswalks: []`, `plaza: null`, `cars: []`, `roadStyle: 'dirt'`, `ground: 'grass'`.
- [ ] **Step 2:** Remover de `places.ts` o que moveu (`world`, `start`, `places`, `roads`, `pond`, `npcs`, `scenery`) e imports que ficarem sem uso. `Picker.tsx` continua importando `allCreatures`.
- [ ] **Step 3:** `World.tsx`: trocar os imports de dados por leitura de `scene` (`scene.world`, `scene.start`, `scene.places`, `scene.roads`, `scene.pond`, `scene.scenery`, `scene.npcs`). `keepInside` passa a receber o `world` da cena (`keepInside(point, world)`); `Island` usa `scene.world` via `style={{ width, height }}` em vez de constantes do módulo. `position` começa em `{ ...scene.start }`. `visibleNpcs` filtra `scene.npcs`.
- [ ] **Step 4:** `App.tsx`: renderizar `<World creature={creature} scene={scenes.village} />`.
- [ ] **Step 5: Verificar** — `npm run build` e `npm run lint` sem erros. Rodar `npm run dev` e conferir no navegador que a vila está idêntica (7 lugares, NPCs, lagoa, andar e abrir diálogos funcionam).
- [ ] **Step 6: Commit** — `git add src && git commit -m "Move dados do mundo para cenas"`

---

### Task 2: Dividir o World em componentes

**Files:**
- Create: `src/components/Ground.tsx`, `src/components/PlaceBuilding.tsx`
- Modify: `src/components/World.tsx`

**Interfaces:**
- Produces: `Ground({ scene }: { scene: Scene })` — renderiza ruas, faixas, lagoa e praça (quando existirem) e cenário; contém os estilos `Road`, `Pond`, `Scenery` hoje em `World.tsx`.
- Produces: `PlaceBuilding({ place, near, label, onWalk }: { place: Place; near: boolean; label: string; onWalk: (place: Place) => void })` — contém `Building`, `Sign`, `Guardian`, `Marker`, `Label`.
- Consumes: `Scene`, `Place`, `getGuardian`, `buildings`, `marker`, `spriteColors`, `nature`.

- [ ] **Step 1:** Mover os styled components e o JSX correspondentes para os dois arquivos, sem mudar CSS nem comportamento. `World.tsx` usa `<Ground scene={scene} />` e `scene.places.map(... <PlaceBuilding .../>)`.
- [ ] **Step 2: Verificar** — `npm run build`, `npm run lint`; conferir no navegador que nada mudou (brilho do prédio ao chegar perto, marcador, rótulo, guardião).
- [ ] **Step 3: Commit** — `git add src && git commit -m "Divide World em Ground e PlaceBuilding"`

---

### Task 3: Dia e noite

**Files:**
- Create: `src/components/Atmosphere.tsx`
- Modify: `src/components/World.tsx`, `src/components/Toolbar.tsx`, `src/GlobalStyle.tsx`, `src/data/sprites.ts`, `src/components/Ground.tsx`, `src/components/Dialog.tsx` (só se faltar transição/contraste)

**Interfaces:**
- Produces (`Atmosphere.tsx`): `Sky()` (fundo: estrelas já existentes ficam em `World`; aqui entram lua, sol, céu azul e nuvens), `Lighting()` (filtro noturno + vinheta), `Fireflies({ width, height }: { width: number; height: number })`. Nenhum recebe `time`: todos usam seletores `:root[data-time='day'] &` / `:root[data-time='night'] &`.
- Produces (CSS): variáveis `--window` e `--headlight` na raiz, e o atributo `data-world` na raiz enquanto o `World` está montado.
- Consumes: `useTheme().time` / `toggleTime` (já existem), `text.easy.day` / `text.easy.night` (rótulos do botão, já existem).

- [ ] **Step 1:** `World.tsx`: `useEffect` que define `document.documentElement.dataset.world = 'true'` ao montar e remove (`delete ...dataset.world`) ao desmontar.
- [ ] **Step 2:** `GlobalStyle.tsx`: adicionar `--window` (noite `#ffd966`, dia `#9ec8ec`) e `--headlight` (noite `#fff3b0`, dia `#d9dde4`) em `:root` / `:root[data-time='day']`. Adicionar `:root[data-world][data-time='day']` com variáveis claras iguais às de `:root[data-mode='easy'][data-time='day']` (`--bg`, `--surface`, `--surface-light`, `--border`, `--text`, `--muted`, `color-scheme: light`). Adicionar `transition: background-color 0.8s, color 0.8s, border-color 0.8s` em `body` e nos painéis do mundo (`Menu`, `Prompt`, painel do `Dialog`) — nunca em `*`, para não sobrescrever as transições de hover existentes.
- [ ] **Step 3:** `sprites.ts`: no `spriteColors`, trocar as cores `g` e `s` por `'var(--window)'` (são só janelas de prédios; conferir com busca que `g`/`s` não aparecem em `mascot`, `marker`, `pedestal`, `nature`).
- [ ] **Step 4:** `Atmosphere.tsx`:
  - `Sky`: camada absoluta atrás da ilha; de dia, degradê azul (`#7ec8ff` → `#bfe6ff`), sol pixel no canto superior direito e 3 nuvens pixel animadas com `translate` linear lento; de noite, lua pixel no mesmo canto. Transição de `opacity` de 1s entre as camadas. Parallax leve usando `--mx`/`--my` como em `Stars`.
  - `Lighting`: sobre a ilha, `pointer-events: none`; de noite, filtro `rgba(10, 20, 60, 0.45)` com `mix-blend-mode: multiply` e vinheta forte; de dia, vinheta leve (`rgba(0,0,0,0.15)`) e sem filtro. Substitui o `Vignette` atual de `World.tsx`.
  - `Fireflies`: 10 pontos 4x4px com posições determinísticas (calculadas pelo índice, sem `Math.random` no render), `opacity` e `translate` animados em CSS, visíveis só de noite.
  - Em `@media (prefers-reduced-motion: reduce)`, parar as animações.
- [ ] **Step 5:** `World.tsx`: esconder as `Stars` de dia (`:root[data-time='day'] &` com `opacity: 0` e transição); renderizar `<Sky />` antes da ilha, `<Fireflies .../>` dentro da ilha (só na cena com `scene.id === 'village'`) e `<Lighting />` depois. Adicionar ao `Player` um halo: `span` atrás do `Body` com `radial-gradient` na cor de destaque, visível só de noite (`opacity` por `data-time`).
- [ ] **Step 6:** `Ground.tsx` e `Island`: o chão da vila usa cores mais claras de dia (`:root[data-time='day'] &` trocando `background-color` e os dois pontos do padrão) com `transition: background-color 0.8s`.
- [ ] **Step 7:** `Toolbar.tsx`: mostrar o botão sol/lua sempre que `mode` for truthy (hoje só em `mode === 'easy'`); manter `aria-label`/`title` atuais.
- [ ] **Step 8: Verificar** — build e lint; no navegador, alternar dia/noite no mundo pixel e no modo leitura (um só botão, mesma escolha salva); conferir de dia: HUD, menu, prompt, diálogos legíveis; telas de entrada e de escolha do monstrinho **não** mudam; emular `prefers-reduced-motion` e ver nuvens/vagalumes parados.
- [ ] **Step 9: Commit** — `git add src && git commit -m "Adiciona ciclo de dia e noite ao mundo pixel"`

---

### Task 4: Cena da cidade

**Files:**
- Modify: `src/data/sprites.ts`, `src/data/scenes.ts`, `src/components/Ground.tsx`, `src/components/PlaceBuilding.tsx` (se o tamanho do sprite mudar)

**Interfaces:**
- Produces (`sprites.ts`): `buildings` ganha `apartment` (Sobre), `tech` (Stack), `postOffice` (Contato) e `storefront` (4 projetos, com toldo `r`); `NatureType` ganha `lamp`, `bench`, `fountain`, `hedge`; export `vehicles = { car: string[] }` com chave nova `h` (farol) no `spriteColors` apontando para `'var(--headlight)'`.
- Produces (`scenes.ts`): `SceneId = 'village' | 'city'`; `scenes.city`.
- Consumes: tipos da Task 1 e `Ground` da Task 2.

Dados da cidade (valores pinados; o implementador desenha os sprites e a paleta):

- `world: { width: 2400, height: 1500, margin: 240 }`, `start: { x: 1200, y: 900 }`, `roadStyle: 'asphalt'`, `ground: 'concrete'`, `pond: null`.
- Lugares (porta = `y + 70`): `about` (360, 440, apartment); `stack` (1200, 440, tech); `contact` (2040, 440, postOffice); `fluxo` (300, 1290), `estoque` (900, 1290), `academia` (1500, 1290), `filaZero` (2100, 1290), todos `storefront`, mesmos ícones e matizes (`hue`) da vila.
- `roads` (asfalto, altura 64): avenida horizontal norte `{ x: 60, y: 530, width: 2280, height: 64 }`, sul `{ x: 60, y: 1380, width: 2280, height: 64 }`; verticais `{ x: 60, y: 530, width: 64, height: 914 }`, `{ x: 2276, ... }`, `{ x: 740, ... }`, `{ x: 1596, ... }`; mais uma calçada (largura 40) de cada lugar até a avenida mais próxima, no mesmo padrão `...places.map` da vila (`place.y < 750` → norte, senão sul).
- `crosswalks`: um por cruzamento das 4 verticais com as 2 horizontais (retângulos 64x24 na boca de cada cruzamento).
- `plaza`: `{ x: 804, y: 660, width: 792, height: 640 }` com a fonte (`fountain`) em (1200, 980) e bancos/arbustos ao redor.
- `scenery`: `lamp` a cada ~300px ao longo das duas avenidas horizontais (lado de cima da norte, lado de baixo da sul), `hedge` nos quarteirões, árvores nos cantos e dentro da praça; nada sobre as ruas nem sobre `start`.
- `npcs`: os mesmos 6 de `village`, reposicionados nas calçadas das avenidas (`y` ≈ 515 e 1365), nunca sobre a fonte.
- `cars`: preenchido na Task 6 (agora `[]`).

- [ ] **Step 1:** Em `sprites.ts` desenhar os sprites novos no estilo atual (letras de `spriteColors`, contorno `o`, janelas `g`/`s`, toldos/telhados `r`/`R`). Lampiões e carro com altura/largura coerentes com `tree` (pixel 4 a 6).
- [ ] **Step 2:** Em `scenes.ts` ampliar `SceneId` e adicionar `scenes.city` com os valores acima.
- [ ] **Step 3:** `Ground.tsx`: estilos por `scene.roadStyle` (`asphalt`: `#2b2d33`, linha central tracejada, borda de calçada clara de 8px; `dirt`: o atual), por `scene.ground` (`concrete`: cinza com padrão leve, claro de dia, escuro de noite, ambos com transição), `crosswalks` (listras com `repeating-linear-gradient`) e `plaza` (retângulo de grama com borda). Cada `lamp` renderiza um brilho (`span` com `radial-gradient` na cor `--headlight`) visível só de noite.
- [ ] **Step 4: Verificar** — `npm run build` e `npm run lint`. Como o botão de troca só vem na Task 5, conferir a cidade temporariamente trocando `scenes.village` por `scenes.city` em `App.tsx` (desfazer em seguida): os 7 lugares alcançáveis pelo menu e por clique, nenhum NPC/árvore sobre a fonte ou nas ruas, mapa rola com a câmera, de dia e de noite.
- [ ] **Step 5: Commit** — `git add src && git commit -m "Adiciona a cena da cidade"`

---

### Task 5: Trocar de cenário

**Files:**
- Modify: `src/App.tsx`, `src/components/Toolbar.tsx`, `src/data/content.ts`

**Interfaces:**
- Produces: `getSavedScene(): SceneId` em `App.tsx` (lê `localStorage('scene')`; qualquer valor fora de `'village' | 'city'` vira `'village'`).
- Produces: `Toolbar` props novas `sceneId: SceneId` e `onSwitchScene: () => void`.
- Produces (textos): `text.ui.toCity` e `text.ui.toVillage` em PT (`'Ir para a cidade'`, `'Ir para a vila'`) e EN (`'Go to the city'`, `'Go to the village'`).

- [ ] **Step 1:** `content.ts`: adicionar as duas chaves em `ui` nos dois idiomas.
- [ ] **Step 2:** `App.tsx`: estado `sceneId` iniciado por `getSavedScene()`, efeito que grava em `localStorage('scene')`, `onSwitchScene` chamando `withCurtain(() => setSceneId(sceneId === 'village' ? 'city' : 'village'))`, e `<World key={sceneId} creature={creature} scene={scenes[sceneId]} />`.
- [ ] **Step 3:** `Toolbar.tsx`: botão visível quando `mode === 'pixel' && creature`, ícone `Building2` (lucide) quando em vila e `Trees` quando em cidade, `aria-label` e `title` do texto de destino.
- [ ] **Step 4: Verificar** — build e lint; no navegador: trocar de cena com a cortina, o personagem nasce no `start` da nova cena, recarregar mantém a cena, `localStorage.setItem('scene', 'x')` e recarregar abre a vila; com um diálogo aberto, trocar de cena fecha o diálogo e o personagem não anda sozinho.
- [ ] **Step 5: Commit** — `git add src && git commit -m "Permite alternar entre vila e cidade"`

---

### Task 6: Carros

**Files:**
- Create: `src/components/Cars.tsx`
- Modify: `src/data/scenes.ts`, `src/components/World.tsx`

**Interfaces:**
- Produces: `Cars({ cars }: { cars: Car[] })` — cada carro é um `div` absoluto na ilha com `z-index` igual ao seu `y`, animação CSS `translate` de `from` a `to` em `duration` s (`linear infinite alternate`, `animation-delay: delay`), e `Flipper` com a virada instantânea de `Walker.tsx` (`step-end`) para espelhar o sprite na volta. Cor: `accent` usa o destaque, `white`/`grey` cores fixas via `colors` do `PixelArt`. Faróis (`h`) acesos de noite e apagados de dia.
- Consumes: `Car` e `vehicles.car` das tarefas anteriores.

- [ ] **Step 1:** `scenes.city.cars`: 3 carros em cada avenida horizontal (6 no total), `from: 100`, `to: 2260`, durações 22–34 s, `delay` negativo e diferentes entre si, centralizados na faixa (`y: 562` e `y: 1412`), cores variadas (`accent`, `white`, `grey`).
- [ ] **Step 2:** Criar `Cars.tsx` e renderizar `<Cars cars={scene.cars} />` dentro da ilha, só quando `scene.cars.length > 0`. `@media (prefers-reduced-motion: reduce)`: sem animação (carros parados na posição `from`).
- [ ] **Step 3: Verificar** — build e lint; na cidade os carros andam e viram sem piscar, nunca bloqueiam o personagem, faróis acendem só de noite; vila sem carros.
- [ ] **Step 4: Commit** — `git add src && git commit -m "Adiciona carros na cidade"`

---

### Task 7: Verificação final

- [ ] **Step 1:** `npm run build` e `npm run lint` sem erros ou avisos novos.
- [ ] **Step 2:** No navegador (o Chrome do Playwright não está instalado neste computador: pedir ao usuário para conferir, ou instalar só com a permissão dele), passar por: vila e cidade × dia e noite × desktop e ~390px de largura. Em cada uma: HUD e menu sem sobreposição, os 7 lugares abrem diálogo (menu e clique), texto legível, console sem erros.
- [ ] **Step 3:** Emular `prefers-reduced-motion: reduce` e conferir nuvens, vagalumes e carros parados e troca de cor instantânea.
- [ ] **Step 4:** Conferir que o modo leitura, as telas de entrada e de escolha do monstrinho continuam como antes e que PT/EN mostram os textos novos.
- [ ] **Step 5:** Atualizar a memória do projeto (`portfolio-projeto.md`) com a decisão final de cenários e dia/noite.
