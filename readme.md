
# PB.BET — Seu portal do futebol paraibano

Este projeto é uma demonstração de um portal de futebol paraibano, desenvolvido para fornecer informações abrangentes sobre os times, resultados, tabela do campeonato, canais de transmissão e funcionalidades interativas para o usuário, como cadastro, login e gerenciamento de perfil.

## DESENVOLVEDORES DO PROJETO

* [ PEDRO AMORIM    ]
* [ Henrique Rafael ]
* [ Kaike Medeiros  ]
* [ Mateus Guilherme]

## Mudanças Realizadas

As seguintes mudanças e melhorias foram implementadas no projeto:

### 1. Atualização de Escudos dos Times

Para garantir a precisão e a modernidade visual do portal, os escudos de alguns times foram atualizados para suas versões mais recentes. Esta atualização foi realizada diretamente no array `TEAMS` dentro do arquivo `scripts.js`.

* **Sousa (ID 4):** O escudo do time Sousa foi atualizado para a imagem mais recente, refletindo sua identidade visual atual.
* **Atlético Cajazeirense (ID 7):** O escudo do Atlético Cajazeirense foi atualizado com o logo mais recente, garantindo a representação correta do clube.
* **Atlético Várzea (ID 19):** O escudo do Atlético Várzea foi atualizado para sua versão mais atualizada.
* **Ferroviário PB (ID 20):** O escudo do Ferroviário PB foi atualizado, assegurando que todos os times estejam representados com seus logos corretos.

Essas atualizações visam proporcionar uma experiência visual mais autêntica e profissional para os usuários.

### 2. Melhorias na Acessibilidade por Voz

A funcionalidade de acessibilidade por voz foi aprimorada e expandida para tornar o portal mais inclusivo. As mudanças foram implementadas no arquivo `acessibilidade.js`.

* **Botão de Ativação/Desativação:** Um botão dedicado (`#ativar-voz`) foi adicionado na página de cadastro (`cadastro.html`) para permitir que o usuário ative ou desative facilmente a funcionalidade de acessibilidade por voz. Este botão também possui um `aria-label` dinâmico para melhor suporte a leitores de tela.
* **Feedback Sonoro Detalhado:** O sistema agora fornece feedback sonoro mais descritivo ao interagir com elementos clicáveis. Ao clicar em botões, links, inputs de tipo `button` ou `submit`, e `labels`, o sistema descreve o elemento e sua função.
* **Leitura de Conteúdo Principal (Shift+Alt+L):** Uma nova funcionalidade foi adicionada para permitir que usuários com deficiência visual leiam o conteúdo principal de qualquer página. Ao pressionar `Shift + Alt + L`, o sistema sintetiza e fala todo o texto visível dentro da tag `<main>` (ou `<body>` se `<main>` não estiver presente), fornecendo um resumo auditivo do conteúdo da página.
* **Leitura ao Focar Elementos:** A funcionalidade `focusin` foi implementada para que, ao navegar pelos elementos interativos (inputs, selects, textareas, botões, links) usando a tecla `Tab`, o sistema leia automaticamente a descrição do elemento focado.
* **Seleção de Voz em Português do Brasil:** O script agora tenta carregar e utilizar uma voz em português do Brasil (`pt-BR`) para a síntese de fala, garantindo uma experiência mais natural e compreensível para os usuários brasileiros.

* **Remoção de Repetições:** A função `lerTodosTextos` foi otimizada para evitar a leitura de textos duplicados e filtrar textos muito curtos, resultando em uma experiência auditiva mais concisa e útil.

Essas melhorias visam tornar o portal mais acessível e utilizável para pessoas com deficiência visual, seguindo as melhores práticas de acessibilidade web.

### 3. Refatoração e Organização do Código

Diversas refatorações foram realizadas para melhorar a estrutura, a manutenibilidade e a escalabilidade do código.

* **Centralização de Dados e Funções Globais (`scripts.js`):**
* O array `TEAMS`, contendo todos os dados dos times, foi centralizado em `scripts.js`, tornando-o uma fonte única de verdade para as informações dos clubes.
  * Funções utilitárias como `setFavorite`, `getFavorite`, `setSelectedTeamId`, `getSelectedTeam`, `setUser`, `getUser`, `removeUser`, `q`, `findTeamByIdParam`, `renderTeamCard`, `filterAndSortTeams`, `renderTeamsInto`, `populateCityFilter`, e `attachTeamsControls` foram consolidadas em `scripts.js`. Isso promove a modularidade e evita a duplicação de código em diferentes arquivos HTML.

* **Header Dinâmico e Responsivo:**

* O cabeçalho (`<header class="container">`) foi refatorado para ser renderizado dinamicamente via JavaScript através da função `renderHeader()` em `scripts.js`. Isso permite que o cabeçalho seja consistente em todas as páginas e reaja a estados do usuário (logado/deslogado).

* O cabeçalho agora inclui links de navegação, uma barra de pesquisa global (`#global-search`), uma área de usuário (`#header-user-area`) que exibe o time favorito ou o nome do usuário logado, e links de autenticação (`#auth-links`) para "Entrar" e "Cadastrar" (visíveis apenas para usuários deslogados).

* A navegação (`.main-nav`) agora é exibida apenas quando o usuário está logado, e os links de autenticação são ocultados.

* A função `setActiveNav()` foi implementada para destacar o link da página atual na navegação.

* A busca global no cabeçalho (`#global-search`) agora redireciona para a página de times (`times.html`) com o termo de busca como parâmetro de URL.

* **Estilização Consistente (`styles.css`):**
* A paleta de cores foi ajustada para usar variáveis CSS (`--brand-1`, `--brand-2`, `--brand-3`) para as cores da marca, garantindo consistência e facilidade de alteração.

* O estilo do cabeçalho (`.site-header`) foi aprimorado com efeitos de `backdrop-filter` e `box-shadow` para um visual moderno de "glassmorphism".

* A logo (`.brand .logo`) foi aprimorada para incluir um fallback de texto (`.logo-fallback`) que aparece caso a imagem do escudo não carregue, melhorando a robustez visual.

* Os botões de autenticação no cabeçalho (`#auth-links`) tiveram seus estilos padronizados para garantir um tamanho e alinhamento consistentes.

* A responsividade do cabeçalho e de outros elementos foi ajustada para telas menores (`@media (max-width:800px)`).

* **Tratamento de Erros e Feedback ao Usuário:**

* Mensagens de erro e sucesso nos formulários de cadastro (`cadastro.html`) e login (`login.html`) foram aprimoradas para serem mais claras e informativas, com cores distintas para sucesso e falha.

* A página de perfil (`profile.html`) agora exibe uma mensagem clara se o usuário não estiver logado e oferece botões para login/cadastro.

* **Delegação de Eventos:** A delegação de eventos de clique nos cards de time (`.team-card`) na página `times.html` foi aprimorada para garantir que a navegação para os detalhes do time funcione corretamente, mesmo com outros handlers de clique (como o botão de favorito).

Essas mudanças contribuem para um código mais limpo, modular, eficiente e fácil de manter, além de proporcionar uma experiência de usuário mais fluida e agradável.

* **Adicionais** O site agora conta com mais adicionais, adicionamos agora em cadastro uma aba para inserir idade, na classe "Times" inserimos um gráfico. Contudo deixmos o site mais dinâmico.

## Para mais informações

* <pedro.filho@academico.ifpb.edu.br>

---

* <mateus.guilherme@academico.ifpb.edu.br>

---

* <kaike.medeiros@academico.ifpb.edu.br>

---

* <rafael.lucena@academico.ifpb.edu.br>

---
