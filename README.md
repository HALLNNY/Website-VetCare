# VetCare - Gestão de Clínica Veterinária
 
Projeto prático da disciplina **Programação Web Front-End** (2026), desenvolvido pelo **Grupo 15**.


## Integrantes - Grupo 15
 
| Nome | Currículo |
|---|---|
| Marcelo Augusto Tavares da Silva | [Ver currículo](https://marcelosilva2003.github.io/curriculo/) |
| Mateus Schommer | [Ver currículo](https://mateusschommer.github.io/web-frontEnd/) |
| Rauni Misael da Silva | [Ver currículo](https://hallnny.github.io/Curriculo_Rauni_Misael/) |
 
---
 
## Sobre este documento
 
Este README descreve o projeto **a partir do que existe nos arquivos**: HTML, CSS, JavaScript e recursos visuais. Ele foi escrito para quem não participou do desenvolvimento e precisa entender o site antes de dar manutenção ou continuidade.
 
As afirmações são marcadas quando necessário:
 
- **[Identificado]**: está diretamente nos arquivos.
- **[Interpretação]**: conclusão necessária para explicar o funcionamento.
- **[Não determinado]**: não dá para saber só pelos arquivos.
O documento não altera nem avalia o código, apenas o descreve.
 
---
 
## 1. Finalidade do projeto
 
O **VetCare** é um site de gerenciamento interno de uma clínica veterinária. Ele reúne uma página de apresentação, cadastro e login de contas, e um painel administrativo para cadastrar usuários e animais.
 
**Evidências identificadas:**
 
- O título e a descrição do `index.html` dizem "sistema de gerenciamento interno de clínica veterinária".
- O texto da página principal fala em organizar "usuários, pacientes animais, tutores e registros da clínica".
- O painel (`admin.html`) tem formulários e listas de usuários e de animais (tipo, espécie, raça, porte, idade, descrição do problema).
- O rodapé identifica o "Grupo 15" e a disciplina "Programação Web Front-End", e os arquivos seguem as etapas de um projeto acadêmico (página principal, cadastro, login e admin).
**[Interpretação]:** é um projeto acadêmico de front-end. Não há servidor, e o que o usuário preenche fica salvo apenas no navegador.
 
---
 
## 2. Visão geral do sistema
 
### O que o usuário consegue fazer
 
| Ação | Onde |
|---|---|
| Ver a apresentação da clínica, o carrossel de destaques e as áreas do sistema | `index.html` |
| Alternar entre modo claro e modo escuro | botão 🌙/☀️ no menu de todas as páginas |
| Criar uma conta (nome, e-mail, usuário, telefone, senha) | `cadastro.html` |
| Entrar com usuário e senha | `login.html` |
| Cadastrar, pesquisar e excluir usuários (a lista inclui quem se cadastrou pelo site) | `admin.html` |
| Cadastrar, pesquisar e excluir animais de qualquer usuário (tutor) | `admin.html` |
| Cadastrar, pesquisar e excluir os **próprios** animais (exige login) | `meus-animais.html` |
 
### Fluxo de utilização
 
```
Visitante
   ↓
index.html ──► cadastro.html ──(grava a conta e registra o usuário em "usuarios")──► login.html
   │                                                                                    │ (valida a conta)
   │                                                                                    ↓
   │                                                                             meus-animais.html ──(grava em "animais")
   │                                                                                    │
   └──► admin.html  ◄───────────── mostra usuários e animais gravados pelas telas acima ┘
        (acesso direto pelo menu, sem login)
```
 
O menu de todas as páginas tem 5 links: **Início**, **Cadastro**, **Login**, **Admin** e **Meus animais**.
 
---
 
## 3. Inventário e estrutura de arquivos
 
### Arquivos encontrados
 
| Tipo | Arquivos |
|---|---|
| HTML | `index.html`, `cadastro.html`, `login.html`, `admin.html`, `meus-animais.html` |
| CSS | `style.css` (cerca de 2.050 linhas) |
| JavaScript | `script.js`, `auth.js`, `meus-animais.js`, `tema.js`, `carrossel.js` |
| Imagens vetoriais | `logo.svg`, `hero.svg` |
| Fotografias | `cuidados.png`, `ficha_animal.png`, `vacina.png`, `exame.png`, `hequipe.jpg` |
| Outros | Nenhum arquivo JSON, de configuração, fonte local ou biblioteca local foi encontrado |
 
### Estrutura esperada pelas referências dos HTML
 
```
VetCare/
├── index.html
├── cadastro.html
├── login.html
├── admin.html
├── meus-animais.html
├── style.css
├── script.js
├── auth.js
├── meus-animais.js
├── tema.js
├── carrossel.js
├── logo.svg
├── hero.svg
├── README.md
└── img/
    ├── cuidados.png
    ├── ficha_animal.png
    ├── vacina.png
    ├── exame.png
    └── hequipe.jpg
```
 
**[Identificado]:** o `index.html` usa os caminhos `img/cuidados.png`, `img/ficha_animal.png`, `img/vacina.png`, `img/exame.png` e `img/hequipe.jpg` no carrossel. Já `logo.svg` e `hero.svg` são chamados sem pasta, ou seja, ficam no mesmo nível dos HTML.
 
**[Não determinado]:** os arquivos analisados vieram sem a organização de pastas, então a existência real da pasta `img/` não pôde ser confirmada. A árvore acima é a que as referências do código exigem. Se as imagens do carrossel não estiverem em `img/`, o carrossel fica sem fotos.
 
### Tamanho das imagens (identificado)
 
| Arquivo | Dimensões | Tamanho aproximado |
|---|---|---|
| `hequipe.jpg` | 6519 × 4348 px | 11,5 MB |
| `ficha_animal.png` | 3000 × 2000 px | 2,5 MB |
| `cuidados.png` | 1920 × 1277 px | 1,5 MB |
| `exame.png` | 1024 × 683 px | 0,8 MB |
| `vacina.png` | 1000 × 525 px | 0,3 MB |
 
Todas são carregadas pelo carrossel da página principal.
 
---
 
## 4. Telas
 
### `index.html` - Página principal
- **Cabeçalho** com logo, menu de 5 links e botão de tema.
- **Carrossel** (`#carrossel`) com 5 slides, cada um com foto, etiqueta, título e link. Os destinos dos links são: `#sobre`, `#modulos`, `cadastro.html`, `login.html` e `admin.html`.
- **Hero** com título "Cuidar de quem cuida dos nossos pets", texto de apresentação, os botões "Criar conta" e "Entrar", e a ilustração `hero.svg`.
- **Números da clínica** (`.numeros`): +1.200 pacientes, +800 tutores, 12 profissionais e 24h de plantão. São textos fixos no HTML, sem ligação com dados.
- **Áreas do sistema** (`#modulos`): 6 cartões (Usuários, Pacientes, Tutores, Agendamentos, Prontuários, Estoque), também só com texto descritivo.
- **Sobre** (`#sobre`) com lista de 4 itens e um destaque "Atendimento com carinho".
- **Rodapé** com 3 colunas (identificação, navegação e equipe com links dos currículos). A coluna de navegação inclui "Meus animais".
### `cadastro.html` - Criar conta
Formulário `#cadastro-form` com 5 campos obrigatórios: nome completo, e-mail, nome de usuário, telefone e senha. Botão "Enviar cadastro". Mostra erros em `#mensagem-cadastro` e tem link para o login. Ao salvar a conta, o usuário também é registrado na lista do painel admin.
 
### `login.html` - Entrar
Formulário `#login-form` com usuário e senha, ambos obrigatórios. Mostra erros em `#mensagem-login` e tem link para o cadastro. Ao entrar com sucesso, segue para `meus-animais.html`.
 
### `admin.html` - Painel administrativo
Cinco blocos, de cima para baixo:
 
1. **Resumo**: três cartões (`#total-usuarios`, `#total-hoje`, `#total-semana`).
2. **Novo usuário**: formulário `#form-usuario` (nome de usuário e e-mail) com botões "Cadastrar" e "Limpar campos".
3. **Usuários cadastrados**: pesquisa, botão "Excluir todos" e lista `#lista-usuarios`.
4. **Cadastro de animal**: formulário `#form-animal` (tutor, nome, tipo, espécie, raça, porte, idade, descrição do problema) com botões "Cadastrar animal" e "Limpar campos".
5. **Animais cadastrados**: pesquisa, botão "Excluir todos" e lista `#lista-animais`.
### `meus-animais.html` - Meus animais
Página para o usuário logado cadastrar os próprios animais. Se não houver login, ela redireciona para `login.html`.
 
1. **Cabeçalho da página** com a saudação (`#nome-logado`) e o botão "Sair" (`#btn-sair`).
2. **Cadastro de animal**: formulário `#form-animal` com os mesmos campos do admin, **sem** o campo de tutor (o tutor é o próprio usuário logado).
3. **Meus animais cadastrados**: pesquisa por nome do animal, botão "Excluir todos" (apaga só os animais do usuário) e lista `#lista-animais`.
---
 
## 5. Responsabilidade dos arquivos
 
| Arquivo | Responsabilidade | Carregado por |
|---|---|---|
| `index.html` | Página de apresentação, com o carrossel | - |
| `cadastro.html` | Formulário de criação de conta | - |
| `login.html` | Formulário de login | - |
| `admin.html` | Painel de usuários e animais | - |
| `meus-animais.html` | Cadastro e lista dos animais do usuário logado | - |
| `style.css` | Visual de todas as páginas, incluindo modo escuro e responsividade | as 5 páginas (no `<head>`) |
| `tema.js` | Modo claro/escuro | as 5 páginas (no `<head>`) |
| `carrossel.js` | Comportamento do carrossel | `index.html` (fim do `<body>`) |
| `auth.js` | Cadastro e login de contas; registra a conta na lista de usuários do admin; funções de armazenamento compartilhadas | `cadastro.html`, `login.html` e `meus-animais.html` (fim do `<body>`) |
| `script.js` | Lógica do painel administrativo | `admin.html` (fim do `<body>`) |
| `meus-animais.js` | Lógica da página do usuário logado (depende de `auth.js`) | `meus-animais.html` (fim do `<body>`, depois de `auth.js`) |
| `logo.svg` | Logo e ícone da aba | as 5 páginas |
| `hero.svg` | Ilustração do hero e das telas de cadastro/login | `index.html`, `cadastro.html`, `login.html` |
 
---
 
## 6. HTML
 
### Estrutura comum às 5 páginas
- `<html lang="pt-BR">`, `<meta charset>`, `<meta viewport>`, `<title>`, ícone `logo.svg`, folha `style.css` e script `tema.js` no `<head>`.
- `<header>` com `.topo` (logo e `<nav aria-label="Menu principal">`). O link da página atual recebe a classe `ativo`.
- `<main>` com o conteúdo da página e `<footer>`.
- **[Identificado]:** só o `index.html` tem `<meta name="description">`.
### Elementos que o JavaScript usa (contrato entre HTML e JS)
 
| Arquivo JS | IDs e classes esperados no HTML |
|---|---|
| `tema.js` | `#btn-tema` |
| `carrossel.js` | `#carrossel`, `.carrossel-janela`, `.carrossel-trilho` (e seus filhos `.slide`), `.carrossel-seta.anterior`, `.carrossel-seta.proximo`, `.carrossel-pontos` |
| `auth.js` | `#cadastro-form`, `#login-form`, `#nome`, `#email`, `#usuario`, `#telefone`, `#senha`, `#mensagem-cadastro`, `#mensagem-login` |
| `script.js` (usuários) | `#form-usuario`, `#nome-usuario`, `#email-usuario`, `#btn-limpar`, `#pesquisa`, `#btn-pesquisar`, `#btn-excluir-todos`, `#lista-usuarios`, `#mensagem`, `#total-usuarios`, `#total-hoje`, `#total-semana` |
| `script.js` (animais) | `#tutor-animal`, `#form-animal`, `#nome-animal`, `#tipo-animal`, `#especie-animal`, `#raca-animal`, `#porte-animal`, `#idade-animal`, `#problema-animal`, `#btn-limpar-animal`, `#pesquisa-animal`, `#btn-pesquisar-animal`, `#btn-excluir-todos-animais`, `#lista-animais`, `#mensagem-animal` |
| `meus-animais.js` | `#form-animal`, `#nome-animal`, `#tipo-animal`, `#especie-animal`, `#raca-animal`, `#porte-animal`, `#idade-animal`, `#problema-animal`, `#btn-limpar-animal`, `#pesquisa-animal`, `#btn-pesquisar-animal`, `#btn-excluir-todos-animais`, `#lista-animais`, `#mensagem-animal`, `#nome-logado`, `#btn-sair` |
 
### Elementos semânticos usados
`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `h1` a `h3`, `ul`/`li`, `label`/`input`/`select`/`textarea`. Há atributos de acessibilidade: `aria-label`, `aria-pressed`, `aria-live`, `aria-current` (aplicado pelo JS) e `role="status"`.
 
### Formulários
- Os formulários de `cadastro.html` e `login.html` têm `action` e `method="get"`. **[Interpretação]:** com o JavaScript ativo, o evento `submit` é interceptado (`preventDefault`), então esses atributos funcionam apenas como reserva.
- Os formulários do admin (`#form-usuario` e `#form-animal`) e o de `meus-animais.html` (`#form-animal`) não têm `action`.
---
 
## 7. CSS
 
O estilo de todo o projeto está em um único arquivo, `style.css`.
 
### Organização
**[Identificado]:** o arquivo foi construído em camadas. Há 376 regras para 305 seletores distintos, ou seja, vários seletores (como `.card`, `.cards .card`, `.btn-pequeno`) aparecem mais de uma vez e a regra posterior prevalece. Também existem três blocos `:root` de variáveis.
 
### Tipografia
- `@import` do Google Fonts: **Nunito** (600 a 800) e **Poppins** (400 a 700).
- Corpo em Poppins (reserva: Arial, Helvetica). Títulos `h1`, `h2`, `h3` em Nunito.
### Cores (variáveis em `:root`)
| Variável | Valor | Uso identificado |
|---|---|---|
| `--verde` / `--verde-escuro` / `--verde-claro` | `#1f7a6a` / `#14564a` / `#e3f4ef` | cor principal da marca |
| `--laranja` / `--laranja-claro` | `#f28c38` / `#fdeedd` | destaques, botão "Criar conta", rodapé |
| `--azul` / `--roxo` / `--rosa` / `--amarelo` (e `-claro`) | `#2f80ed` / `#7b5cd6` / `#e8559a` / `#f2b705` | itens do menu, cartões, painéis |
| `--fundo`, `--texto`, `--cinza`, `--borda`, `--branco` | - | base clara |
| `--perigo` | `#d64545` | botões de exclusão e mensagens de erro |
| `--sombra`, `--sombra-forte`, `--transicao`, `--raio` | - | sombras, transição e bordas |
 
### Layout
- `body` em coluna (`display: flex`, `min-height: 100vh`), com o rodapé no fim da página.
- `header` fixo no topo (`position: sticky`), com uma faixa de 5 px multicolorida (`header::before`).
- **CSS Grid:** `.hero-conteudo`, `.cards`, `.resumo`, `.rodape-grade`, `.numeros .container`, `.sobre .container`, `.auth-caixa`, `.linha-campos` (2 colunas) e `.lista-usuarios li` (4 colunas: data, nome, e-mail e botão).
- **Flexbox:** `.topo`, `nav ul`, `.acoes-form`, `.barra-ferramentas`, `.grupo-pesquisa` e o trilho do carrossel.
### Componentes visuais
- **Menu:** a cor do hover e do item ativo depende da posição do item (`nav li:nth-child(1)` a `(5)`: verde, azul, roxo, laranja, rosa). O botão de tema é o 6º item e não recebe cor própria.
- **Botões:** `.btn-incluir` (verde), `.btn-pesquisar`, `.btn-limpar`, `.btn-perigo`, `.btn-pequeno`, `.botao-laranja`, `.botao-contorno`, `.btn-tema`.
- **Telas de acesso:** `.auth-lateral.lateral-azul` (cadastro) e `.lateral-roxo` (login). Os IDs `#cadastro-form` e `#login-form` definem a cor do botão de envio e do foco de cada tela.
- **Painéis do admin:** `.painel` e `.painel.painel-azul`.
- **Listas do admin:** a classe `.lista-usuarios` serve às duas listas (usuários e animais). Os campos usam `.item-data`, `.item-nome` e `.item-email`.
- **Sessão do usuário:** `.sessao-usuario` alinha a saudação e o botão "Sair" na página `meus-animais.html`.
- **Mensagens:** `.mensagem`, `.mensagem.erro` (vermelho) e `.mensagem.ok` (verde).
- **Carrossel:** o trilho é um `flex` que desliza por `transform: translateX` (transição de 0,6 s). Cada `.slide` ocupa 100% da largura, com proporção 5/2 e um gradiente escuro por cima. O texto do slide inativo fica invisível (`opacity: 0`).
- **Acessibilidade:** `.so-leitor` (texto só para leitores de tela), `:focus-visible`, asterisco nos campos obrigatórios (`.campo:has(:required) label::after`) e estados `:user-invalid` / `:user-valid` nos `input`.
### Modo escuro
O JS coloca `data-theme="dark"` no `<html>`. O bloco `:root[data-theme="dark"]` redefine as variáveis (fundo `#0e1917`, texto `#e3efec` etc.) e cria `--superficie` (`#16231f`), que só existe nesse bloco. Há ainda uma lista de regras `[data-theme="dark"] ...` para ajustes específicos.
 
### Responsividade e media queries
| Regra | O que faz |
|---|---|
| `max-width: 800px` (blocos de layout) | Passa as grades para 1 coluna, centraliza topo e menu, reduz o `h1`, empilha os botões do admin |
| `max-width: 800px` (lista) | `.lista-usuarios li` passa a ter 2 colunas, com data e e-mail em linha inteira |
| `max-width: 800px` (carrossel) | Slides com 88% de largura e proporção 4/3, texto na parte de baixo |
| `max-width: 480px` | Reduz espaçamentos do topo e do logo |
| `prefers-reduced-motion: reduce` | Desliga animações, transições e rolagem suave |
| `print` | Esconde cabeçalho, rodapé, barra de ferramentas, ações de formulário e `.col-acao` |
 
### Estilos sem uso nos HTML analisados
Os seletores abaixo existem no CSS, mas os elementos correspondentes **não foram encontrados** nos HTML: `table`, `th`, `td`, `.tabela-rolagem`, `.barra-tabela`, `.avatar`, `.col-acao`, `.linha-vazia`, `.usuario-celula`, `.vazio`, `.btn-roxo`, `.card .icone`, `.destaque-sobre .emoji`. Parecem restos de versões anteriores.
 
---
 
## 8. JavaScript
 
Não foram encontradas bibliotecas, `fetch` nem chamadas HTTP. Todo o código usa **DOM API** e **Web Storage API**.
 
### `tema.js`
- Ao carregar (script no `<head>`), lê `tema` no `localStorage`. Se não houver valor válido (`dark` ou `light`), usa a preferência do sistema (`prefers-color-scheme`). Aplica o tema antes de a página ser desenhada.
- No `DOMContentLoaded`, liga o botão `#btn-tema`: cada clique alterna o tema, atualiza o botão (ícone 🌙/☀️, `aria-pressed`, `aria-label`, `title`) e grava a escolha.
- O acesso ao `localStorage` está protegido por `try/catch`.
### `carrossel.js`
Só executa se `#carrossel` existir.
- **Montagem:** cria um botão de ponto (`.ponto`) para cada slide.
- `irPara(indice)`: volta ao início ao passar do último slide, marca o slide e o ponto ativos (`ativo`, `aria-current`) e deixa focáveis só os links do slide ativo.
- `posicionar(animar)`: calcula o deslocamento horizontal para centralizar o slide ativo na janela.
- **Autoplay:** troca de slide a cada 4,5 s (`iniciar`/`parar`). Não inicia se o sistema pedir movimento reduzido.
- **Interações:** setas, pontos, clique em slide inativo, setas ← → do teclado, deslize por toque (mínimo de 50 px), pausa ao passar o mouse, ao focar e quando a aba fica oculta. Recalcula a posição ao redimensionar a janela.
### `auth.js`
Carregado em `cadastro.html`, `login.html` e `meus-animais.html`. Também fornece funções de armazenamento usadas por `meus-animais.js`.
 
- **Funções compartilhadas:** `lerLista` e `gravarLista` (leitura e gravação de qualquer lista em `localStorage`, com `try/catch`), `carregarContas` e `salvarContas`.
- `garantirUsuarioAdmin(conta)`: garante que a conta tenha um registro na lista `usuarios` (a mesma do painel admin). Procura primeiro pelo vínculo (`usuarioId`) e depois pelo e-mail. Se não achar, cria `{id, data, nome, email}`, usando o `id` da conta, a data do cadastro (derivada do `id`) e o **nome de usuário** como `nome`. Devolve o registro.
- **Cadastro** (se `#cadastro-form` existir): lê os 5 campos e recusa se já houver conta com o mesmo usuário **ou** o mesmo e-mail (sem diferenciar maiúsculas). Cria a conta `{id, nome, email, usuario, telefone, senha, usuarioId}`, registra o usuário em `usuarios`, salva em `contas_vetcare` e redireciona para `login.html`. Se não conseguir salvar, mostra mensagem de erro. Não mostra mensagem de sucesso.
- **Login** (se `#login-form` existir): procura uma conta com o mesmo usuário (sem diferenciar maiúsculas) e a mesma senha. Se não achar, mostra "Usuário ou senha incorretos...". Se achar, garante o vínculo com `usuarios` (isso também sincroniza contas criadas antes desse recurso), grava em `sessionStorage` (chave `usuarioLogado`) um resumo da conta **sem a senha** (`id`, `usuarioId`, `nome`, `usuario`, `email`) e vai para `meus-animais.html`.
### `meus-animais.js`
Carregado depois de `auth.js`, de quem depende (`lerLista`, `gravarLista`, `carregarContas`, `salvarContas`, `garantirUsuarioAdmin`, `CHAVE_SESSAO`).
 
- **Controle de acesso:** lê `usuarioLogado` no `sessionStorage`. Sem sessão, ou se a conta não existir mais, vai para `login.html`.
- `obterTutor`: chama `garantirUsuarioAdmin` para a conta logada e guarda o vínculo (`usuarioId`) na conta. Se o administrador tiver excluído o usuário, o registro é recriado.
- `incluirAnimal`: cria o animal no **mesmo formato do admin** (`{id, data, tutorId, tutorNome, nome, tipo, especie, raca, porte, idade, problema}`), com `tutorId` e `tutorNome` do usuário logado, valida que todos os campos foram preenchidos e salva na chave `animais`.
- `renderizarAnimais` / `criarItemAnimal`: mostram **apenas** os animais cujo `tutorId` é o do usuário, com filtro pelo nome do animal.
- `excluirAnimal(id)`: remove um animal. `excluirTodosAnimais`: pede confirmação e remove só os animais do usuário, preservando os dos demais.
- `encerrarSessao` (botão "Sair"): apaga `usuarioLogado` e volta ao login.
### `script.js` - painel administrativo
Duas chaves em `localStorage`: `usuarios` e `animais`. Cada uma guarda **um único array de objetos em JSON**.
 
**Usuários**
 
| Função | O que faz |
|---|---|
| `carregarUsuarios` / `salvarUsuarios` | Lê e grava a chave `usuarios`. Se o JSON for inválido, devolve lista vazia |
| `incluirUsuario` | Valida nome e e-mail preenchidos, recusa e-mail repetido, cria `{id, data, nome, email}`, salva, limpa o formulário, atualiza a tela e mostra mensagem |
| `renderizarLista` | Filtra pelo texto da pesquisa (nome ou e-mail), recria os itens da lista, mostra mensagem de lista vazia ou de "nenhum encontrado", atualiza o resumo e o seletor de tutores |
| `criarItem` | Monta cada linha com data, nome, e-mail e botão "Excluir" |
| `excluirUsuario(id)` | Remove o usuário **e os animais cujo `tutorId` seja o dele**, sem pedir confirmação |
| `excluirTodos` | Pede confirmação e apaga as chaves `usuarios` e `animais` |
| `atualizarResumo` | Calcula total, cadastrados hoje (mesmo dia) e novos em 7 dias |
| `pesquisar`, `aoLimpar`, `formatarData`, `mostrarMensagem`, `mesmoDia` | Auxiliares |
 
**Animais**
 
| Função | O que faz |
|---|---|
| `carregarAnimais` / `salvarAnimais` | Lê e grava a chave `animais` |
| `atualizarSelectTutores` | Recria as opções do campo "Tutor" a partir da lista de usuários, preservando a opção escolhida |
| `incluirAnimal` | Exige um tutor existente, valida que todos os campos foram preenchidos, cria `{id, data, tutorId, tutorNome, nome, tipo, especie, raca, porte, idade, problema}` e salva |
| `renderizarAnimais` / `criarItemAnimal` | Lista e filtra por nome do animal ou nome do tutor |
| `excluirAnimal(id)` / `excluirTodosAnimais` | Remove um ou todos (este com confirmação) |
 
**Eventos:** `submit` dos dois formulários, clique nos botões, `input` e `Enter` nas pesquisas (a lista filtra enquanto se digita). Ao carregar, o script já desenha as duas listas.
 
---
 
## 9. Fluxo dos dados
 
**Cadastro e login de conta**
```
cadastro.html (5 campos)
      ↓  submit
auth.js: confere duplicidade (usuário ou e-mail)
      ↓
localStorage["usuarios"]        ← novo registro {id, data, nome, email}
localStorage["contas_vetcare"]  ← conta (com usuarioId apontando para o registro acima)
      ↓
redireciona para login.html
      ↓  submit
auth.js: procura usuário + senha
      ↓
sessionStorage["usuarioLogado"] (sem senha)  →  meus-animais.html
```
 
**Animais cadastrados pelo próprio usuário**
```
meus-animais.html (7 campos)
      ↓  submit
meus-animais.js: obtém o tutor (usuário logado) e monta o animal
      ↓
localStorage["animais"]  ──►  lista da própria página (só os dele)
                         ──►  painel admin (lista de animais de todos, com "Tutor: ...")
```
 
**Painel administrativo**
```
Formulário de usuário ──► script.js ──► localStorage["usuarios"] ──► lista + resumo + seletor de tutores
                                                                         │
Formulário de animal (escolhe tutor da lista acima)                      │
      ↓                                                                  │
script.js ──► localStorage["animais"] ──► lista de animais               │
                                                                         │
Excluir usuário ──► remove também os animais dele ◄──────────────────────┘
```
 
**Tema:** `#btn-tema` → `tema.js` → atributo `data-theme` no `<html>` → CSS; escolha gravada em `localStorage["tema"]`.
 
Não existe comunicação com servidor ou API.
 
---
 
## 10. Armazenamento e persistência
 
| Chave | Mecanismo | Quem grava | Quem lê | Conteúdo |
|---|---|---|---|---|
| `usuarios` | `localStorage` | `script.js` (admin) e `auth.js` (cadastro, login e Meus animais) | `script.js`, `auth.js` | Array de `{id, data, nome, email}` |
| `animais` | `localStorage` | `script.js` (admin) e `meus-animais.js` | `script.js`, `meus-animais.js` | Array de animais com `tutorId` e `tutorNome` |
| `contas_vetcare` | `localStorage` | `auth.js` | `auth.js`, `meus-animais.js` | Array de contas `{id, nome, email, usuario, telefone, senha, usuarioId}` |
| `tema` | `localStorage` | `tema.js` | `tema.js` | `"dark"` ou `"light"` |
| `usuarioLogado` | `sessionStorage` | `auth.js` | `meus-animais.js` | Resumo da conta logada: `{id, usuarioId, nome, usuario, email}` (sem senha) |
 
**[Identificado]:**
- Os dados ficam só no navegador, sem banco de dados, JSON em arquivo, cookies ou IndexedDB.
- As senhas são guardadas em texto puro na chave `contas_vetcare`.
- `usuarios` (lista do painel admin) e `contas_vetcare` (contas de acesso) são listas **separadas**, ligadas pelo campo `usuarioId` da conta. O cadastro cria o registro correspondente em `usuarios`, e esse registro usa o **nome de usuário** da conta como `nome`.
- Os animais cadastrados em `meus-animais.html` e no admin ficam na **mesma** chave `animais` e no mesmo formato, por isso aparecem nas duas telas.
- O `admin.html` não consulta `usuarioLogado`, então o painel abre sem login.
- Excluir um usuário no admin apaga também os animais dele, mas **não** apaga a conta em `contas_vetcare`. Na próxima vez que essa pessoa entrar ou cadastrar um animal, o registro em `usuarios` é recriado.
---
 
## 11. Dependências e tecnologias
 
| Tecnologia | Onde aparece |
|---|---|
| HTML5 | 5 páginas, com tags semânticas |
| CSS3 | `style.css` (variáveis, Flexbox, Grid, media queries, `:has()`, `:user-invalid`) |
| JavaScript (sem frameworks) | 5 arquivos `.js` |
| DOM API | todos os `.js` |
| Web Storage API | `localStorage` e `sessionStorage` |
| Google Fonts (Nunito e Poppins) | `@import` no início do `style.css` (**única dependência externa de carregamento**) |
 
Os links do rodapé para os currículos (`github.io`) e para o `github.com` são só links de navegação.
 
---
 
## 12. Relações entre os componentes
 
```
index.html ────┬── style.css
               ├── tema.js
               ├── carrossel.js
               ├── logo.svg, hero.svg
               └── img/*.png, img/*.jpg (carrossel)
 
cadastro.html ─┬── style.css, tema.js, logo.svg, hero.svg
login.html ────┤
               └── auth.js ──► localStorage["contas_vetcare"], localStorage["usuarios"], sessionStorage["usuarioLogado"]
 
meus-animais.html ─┬── style.css, tema.js, logo.svg
                   ├── auth.js (funções compartilhadas)
                   └── meus-animais.js ──► localStorage["animais"] (lê também "usuarios", "contas_vetcare" e a sessão)
 
admin.html ────┬── style.css, tema.js, logo.svg
               └── script.js ──► localStorage["usuarios"], localStorage["animais"]
```
 
---
 
## 13. Funcionalidades identificadas
 
| Funcionalidade | Arquivos | Dados | Resultado |
|---|---|---|---|
| Carrossel automático e manual | `index.html`, `carrossel.js`, `style.css` | 5 slides do HTML | Troca de destaques com setas, pontos, teclado, toque e autoplay |
| Modo claro/escuro | `tema.js`, `style.css` | `tema` | Tema aplicado e lembrado |
| Cadastro de conta | `cadastro.html`, `auth.js` | `contas_vetcare`, `usuarios` | Conta salva, usuário incluído na lista do admin e redirecionamento ao login |
| Login | `login.html`, `auth.js` | `contas_vetcare`, `usuarioLogado` | Entrada em `meus-animais.html` ou mensagem de erro |
| Cadastro de usuário (admin) | `admin.html`, `script.js` | `usuarios` | Item na lista e resumo atualizado |
| Pesquisa de usuários | `script.js` | `usuarios` | Lista filtrada por nome ou e-mail |
| Exclusão de um ou de todos os usuários | `script.js` | `usuarios`, `animais` | Remoção da lista e do `localStorage` |
| Limpar campos do formulário de usuário | `admin.html`, `script.js` | - | Formulário limpo e mensagem apagada |
| Cadastro de animal vinculado a tutor | `admin.html`, `script.js` | `usuarios`, `animais` | Item na lista de animais |
| Pesquisa, exclusão de um e de todos os animais (admin) | `script.js` | `animais` | Lista filtrada ou esvaziada |
| Cadastro do próprio animal pelo usuário logado | `meus-animais.html`, `meus-animais.js`, `auth.js` | `usuarioLogado`, `animais`, `usuarios` | Animal salvo com o vínculo do usuário e visível no admin |
| Pesquisa e exclusão dos próprios animais | `meus-animais.js` | `animais` | Lista do usuário filtrada; exclusão de um ou de todos os dele |
| Sair da sessão | `meus-animais.js` | `usuarioLogado` | Sessão encerrada e volta ao login |
| Redirecionamento de quem não está logado | `meus-animais.js` | `usuarioLogado` | Vai para `login.html` |
 
**Descritas na página, mas sem implementação encontrada:** Pacientes (como módulo separado), Tutores (como módulo separado), Agendamentos, Prontuários e Estoque. Aparecem como texto nos cartões da página inicial, sem tela ou código correspondente. Os números do bloco `.numeros` também são texto fixo.
 
---
 
## 14. Regras de negócio
 
**Conta (`auth.js`)**
- Todos os campos do cadastro são obrigatórios (atributo `required`).
- Toda conta criada passa a existir também na lista `usuarios` do painel admin, com o nome de usuário como `nome`. Se já houver um usuário com o mesmo e-mail nessa lista, o vínculo é feito com ele, sem duplicar.
- Não pode haver duas contas com o mesmo usuário nem com o mesmo e-mail, sem diferenciar maiúsculas de minúsculas.
- O login compara o usuário sem diferenciar maiúsculas, mas a senha exige igualdade exata.
- A sessão guarda um resumo da conta, sem a senha.
**Usuários (`script.js`)**
- Nome e e-mail são obrigatórios e não pode haver e-mail repetido (sem diferenciar maiúsculas).
- "Cadastrados hoje" conta os do mesmo dia do calendário. "Novos esta semana" conta os dos últimos 7 dias, **incluindo** os de hoje.
- A pesquisa compara com nome **ou** e-mail, sem diferenciar maiúsculas. A mensagem da lista vazia muda conforme o caso: "Nenhum usuário cadastrado" (não há registros) é diferente de "nenhum usuário encontrado" (a pesquisa não achou nada).
- O resumo sempre usa **todos** os usuários, mesmo com a pesquisa ativa.
- "Excluir todos" pede confirmação. Excluir **um** usuário não pede.
- Excluir usuário(s) apaga também os animais vinculados.
**Animais (admin)**
- Só é possível cadastrar um animal escolhendo um tutor que exista na lista de usuários.
- Todos os campos são obrigatórios.
- A pesquisa compara com o nome do animal ou com o nome do tutor.
- "Excluir todos os animais" pede confirmação. Excluir um animal não pede.
**Meus animais (`meus-animais.js`)**
- A página só funciona com sessão ativa; sem ela, vai para o login.
- O tutor do animal é sempre o usuário logado (não há escolha de tutor).
- A lista mostra e filtra apenas os animais do usuário. "Excluir todos" apaga só os dele e pede confirmação.
- Todos os campos do animal são obrigatórios.
---
 
## 15. Arquitetura identificada
 
**HTML + CSS + JavaScript puro, executado inteiramente no navegador**, sem servidor, API ou banco de dados. Cada página carrega seus próprios scripts. A persistência é feita pela Web Storage API.
 
```
Navegador
 ├── Páginas HTML (4)
 ├── style.css
 ├── JavaScript (tema, carrossel, auth, admin)
 └── Web Storage (localStorage / sessionStorage)
```
 
---
 
## 16. Pontos importantes para manutenção
 
- **Arquivos centrais:** `script.js` (painel), `auth.js` (contas) e `style.css`.
- **Contrato HTML ↔ JS:** os scripts localizam os elementos por **ID** (tabela da seção 6). Renomear um ID no HTML exige ajustar o JS.
- **Ordem de carregamento:** `tema.js` fica no `<head>` (aplica o tema antes de desenhar). Os demais ficam no fim do `<body>`.
- **`script.js` não tem proteção contra elementos ausentes.** Ele acessa os elementos direto, então só funciona em uma página que tenha todos os IDs do admin. `auth.js` e `carrossel.js` verificam antes se os elementos existem.
- **Formato dos dados:** os objetos de `usuarios` e `animais` têm os campos descritos na seção 8. Registros salvos com outro formato podem quebrar a listagem.
- **Vínculo animal ↔ tutor:** o animal guarda `tutorId` e uma cópia do nome (`tutorNome`). Não há função de edição, portanto não há atualização dessa cópia.
- **Menu colorido por posição:** as cores do menu dependem da ordem dos 5 itens (`nth-child`). Acrescentar itens exige novas regras.
- **Imagens:** as fotos do carrossel têm tamanhos grandes (seção 3). O `ficha_animal.png` tem uma marca d'água "Unsplash+" visível na imagem.
- **Dependência entre scripts:** `meus-animais.js` usa funções e constantes de `auth.js`, então `auth.js` precisa ser carregado antes na página.
- **Formato compartilhado de `animais` e `usuarios`:** o admin e `meus-animais.js` gravam nas mesmas chaves. Mudar o formato de um lado exige mudar o outro.
- **Autenticação:** só `meus-animais.html` exige login. O painel admin não verifica login, e as senhas ficam em texto puro. Isso é adequado a uma demonstração acadêmica, mas não a uso real.
---
 
## 17. Limitações desta documentação
 
- **[Não determinado]** A organização real de pastas do repositório (só se sabe o que os HTML referenciam).
- **[Não determinado]** A origem e a licença das fotografias. Só se identificou a marca d'água "Unsplash+" em `ficha_animal.png`.
- **[Não determinado]** O comportamento do site em cada navegador. A análise foi feita lendo o código, sem executá-lo.
- **[Não determinado]** Se HTML e CSS passam nos validadores do W3C. Eles não foram executados.
- **[Não determinado]** O significado pretendido de "usuário" versus "tutor". O painel usa a lista de usuários como lista de tutores, e quem se cadastra no site entra nessa lista, mas a página inicial descreve os dois como módulos distintos.
- Não existe backend, API ou banco de dados no material analisado.
---
 
## 18. Relação com o enunciado da disciplina
 
Informação externa ao código, vinda do enunciado do projeto:
 
| Item do enunciado | Situação nos arquivos |
|---|---|
| Página principal com cabeçalho, rodapé, menu, ícones, caixas de texto, imagens, links, cores e fontes | Presente (ícones: logo, 🌙/☀️ e 🐾) |
| Cadastro com pelo menos 5 campos e envio para o login | Presente (5 campos, redireciona para `login.html`) |
| Item "Admin" no menu abrindo `admin.html` | Presente nas 5 páginas |
| Cadastrar usuário (nome e e-mail) com botão "Cadastrar" | Presente |
| Lista não ordenada com data e os 2 campos, logo abaixo do formulário | Presente (`<ul>` com data, nome e e-mail) |
| Dados em uma única chave do Local Storage, em JSON | Presente (`usuarios`) |
| Limpar campos, excluir um, excluir todos e pesquisar | Presente |
| Apenas DOM e Web Storage | Presente (sem bibliotecas) |
| Currículo via link no rodapé | Presente (3 links) |
| Validação W3C, GitHub Pages, vídeo | Não verificáveis pelos arquivos |
 
---
 
## 19. Como executar
 
1. Baixe ou clone o repositório.
2. Abra o `index.html` em um navegador. Não é preciso instalar nada nem usar servidor.
3. Para testar o fluxo: **Cadastro** (crie a conta) → **Login** → **Meus animais** (cadastre um animal) → **Admin** (confira que o usuário e o animal aparecem).
---
 
## Conclusão
 
O VetCare é um site estático de gestão de clínica veterinária, em HTML, CSS e JavaScript puro, com 5 páginas. As funcionalidades comprovadas no código são: carrossel, modo escuro, cadastro e login de contas (cada conta entra também na lista de usuários do admin), uma página em que o usuário logado cadastra os próprios animais e um painel administrativo que cadastra, pesquisa e exclui usuários e animais. Todos os dados ficam no `localStorage` e no `sessionStorage` do navegador. O fluxo principal é HTML → JavaScript → Web Storage → atualização da tela. As relações entre arquivos estão na seção 12. Os módulos de agendamentos, prontuários e estoque aparecem apenas como texto na página inicial.
 
&copy; 2026 VetCare | Programação Web Front-End
