# Registro de uso de IA (AI Log)

[English](AI_LOG.md) · **Português (Brasil)**

Este registro documenta como a equipe usou IA no processo: o que pedimos, o que a IA gerou, o que revisamos e o que mantivemos ou alteramos. Adicione uma nova entrada sempre que a IA for usada.

**Legenda de status:** Adotado (usado como sugerido) · Adaptado (usado com mudanças) · Rejeitado (não usado) · Pendente (ainda em revisão pela equipe)

Todas as entradas abaixo são da mesma ferramenta e data, salvo indicação contrária: Claude (Claude Sonnet 5.5, chat do claude.ai), 24/11/2026, pedidas pelo Tech Lead.

## Entradas

### 001: Escolha da stack tecnológica
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Contexto:** O briefing do projeto e o modelo de README (tema Bem-estar estudantil) foram compartilhados com a IA.
- **Prompt / objetivo:** Pedimos orientação sobre as melhores tecnologias para o projeto e como começar.
- **O que a IA gerou:** Uma stack recomendada (back-end Node.js + TypeScript com Fastify ou Express, front-end React + Vite + TypeScript com Tailwind, SQLite com Prisma, uma API de IA chamada apenas pelo back-end com fallback de dicas escritas à mão e uma camada de segurança para check-ins muito baixos, Vitest, ESLint/Prettier, GitHub Actions), uma sugestão de divisão de trabalho para 4 pessoas e um plano dia a dia até o code freeze.
- **O que a equipe revisou / alterou:** A stack sugerida não coube nas nossas máquinas (veja as entradas 006 a 009). Abandonamos TypeScript, Fastify, Prisma e Tailwind e mantivemos React, Vite (fixado na versão 5), Node.js com Express e SQLite.
- **Status:** Adaptado. A justificativa vai no `DECISIONS.md`.

### 002: Plano de início para o Tech Lead
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Informamos à IA que a stack estava escolhida e que o usuário é o Tech Lead; perguntamos como começar.
- **O que a IA gerou:** Um checklist ordenado de início: adicionar colaboradores (incluindo o instrutor), proteger a `main`, criar o esqueleto do monorepo e comandos de instalação, um workflow de CI (lint, testes e build em PRs e na `main`), `DECISIONS.md` e `AI_LOG.md` iniciais, convenções de contribuição (branches, Conventional Commits, ninguém aprova o próprio PR), um contrato de API a combinar antes de codar e hábitos de equipe para a semana.
- **O que a equipe revisou / alterou:** Os comandos de instalação dependiam da stack original e foram substituídos pela entrada 010. As partes de processo (colaboradores, proteção da `main`, CI em PRs e na `main`, Conventional Commits, PRs revisados) foram mantidas. A versão do Node no CI mudou de 22 para 20, para combinar com as nossas máquinas. _A equipe deve confirmar._
- **Status:** Adaptado

### 003: Geração deste AI Log
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Perguntamos se o uso de IA deve ser documentado no AI Log e pedimos que a IA gerasse as entradas a partir da conversa.
- **O que a IA gerou:** A primeira versão deste arquivo e da versão em inglês, com as entradas da conversa até aquele momento. Depois atualizado para incluir as entradas 004 a 013.
- **O que a equipe revisou / alterou:** _A ser preenchido pela equipe. Confirme se as entradas estão corretas e complete o que a IA não podia saber._
- **Status:** Pendente

### 004: Perguntas de conceito (Fastify vs React, GitHub Actions)
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Perguntamos se o Fastify é parecido com o React e se o GitHub Actions é obrigatório.
- **O que a IA gerou:** Uma explicação de que o React constrói a interface no navegador, enquanto o Fastify (como o Express) é um framework de servidor que expõe uma API. A confirmação de que o briefing exige um pipeline do GitHub Actions verde (build, lint e testes) nos PRs e na `main`, com o conselho de criá-lo no primeiro dia.
- **O que a equipe revisou / alterou:** A exigência de CI confere com o briefing. _A equipe deve confirmar._
- **Status:** Adotado

### 005: Sugestão de escopo do MVP
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Perguntamos o que colocar no escopo do MVP.
- **O que a IA gerou:** Os seis itens mínimos do MVP do briefing reduzidos ao menor tamanho funcional, regras de segurança (check-in muito baixo não gera texto livre de IA e mostra recursos de apoio, aviso visível sobre os limites do app, revisão humana do tom da IA antes da demo), uma lista explícita do que fica de fora e decisões em aberto (login ou identificador anônimo por dispositivo, um check-in por dia, idioma da interface).
- **O que a equipe revisou / alterou:** _A ser preenchido pela equipe. Os contatos de apoio sugeridos pela IA precisam ser conferidos antes de publicar. O escopo final vai no `DECISIONS.md`._
- **Status:** Pendente

### 006: Erros do Prisma e requisito de versão do Node
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Informamos o erro do comando `prisma init --datasource-provider sqlite` e depois o erro na instalação do Prisma 7.
- **O que a IA gerou:** O primeiro comando (da entrada 001) era para o Prisma 7, mas a CLI já estava na versão 8, então falhou. Depois de uma busca na documentação do Prisma, a IA recomendou fixar o Prisma 7. Essa instalação falhou porque o Prisma exige Node.js 20.19+, 22.12+ ou 24+, e nossas máquinas têm o Node 20.12.2.
- **O que a equipe revisou / alterou:** Descobrimos os dois problemas pelas mensagens de erro reais da CLI e do npm, que mostraram que o primeiro comando da IA estava desatualizado. Abandonamos o Prisma e usamos SQL puro com SQLite.
- **Status:** Rejeitado

### 007: Alternativas para a restrição do Node
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Informamos que não conseguimos instalar o Node nos PCs do laboratório (administrador bloqueia) e perguntamos sobre usar o Node pelo VS Code e sobre alternativas ao Prisma.
- **O que a IA gerou:** Opções: Node portátil em zip, configuração do PATH no terminal do VS Code, GitHub Codespaces, Drizzle ORM com SQLite e Python com Flask como alternativa mais simples.
- **O que a equipe revisou / alterou:** A tentativa com o Node portátil não funcionou no nosso PC. Decidimos continuar com o Node 20.12.2 já instalado e escolher versões de pacotes compatíveis, em vez de trocar de ferramentas.
- **Status:** Rejeitado

### 008: Simplificação da stack para o que a equipe conhece
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Pedimos a versão mais simples possível, em qualquer linguagem, usando o que já conhecemos (JavaScript e um pouco de SQLite), e perguntamos se TypeScript era possível.
- **O que a IA gerou:** Uma configuração simples com JavaScript puro, Express, `better-sqlite3`, o executor de testes embutido do Node e uma configuração do ESLint, além da observação de que o TypeScript só precisa de um Node funcionando.
- **O que a equipe revisou / alterou:** Escolhemos JavaScript (sem TypeScript), Express e SQLite com SQL puro.
- **Status:** Adotado

### 009: Requisitos de versão do React e do Vite
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai), com busca na documentação do Vite
- **Prompt / objetivo:** Perguntamos qual versão o React exige.
- **O que a IA gerou:** Uma explicação de que o React não tem requisito de Node, mas o Vite tem: o Vite 7 exige Node 20.19+ ou 22.12+, enquanto o Vite 5 funciona no Node 18 e 20+. Recomendou criar o projeto com o Vite 5.
- **O que a equipe revisou / alterou:** Decidimos usar React com Vite, JavaScript, HTML, CSS e SQLite. O projeto atual usa Vite 7.3.8 e Vitest 3.2.4, que exigem conferência de compatibilidade com o Node dos computadores do laboratório.
- **Status:** Adotado

### 010: Passo a passo de configuração
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Pedimos um guia de configuração do zero para a stack final.
- **O que a IA gerou:** Passos para começar do zero, arquivos da raiz, o esqueleto do back-end em Express com um endpoint de saúde e um teste, o front-end React/Vite com um proxy para `/api`, um workflow do GitHub Actions para as duas pastas, o primeiro PR com proteção da `main` e passos para a equipe começar.
- **O que a equipe revisou / alterou:** O back-end foi configurado como descrito. O teste do back-end falhou na primeira execução (entrada 011). _A equipe deve completar depois de verificar o front-end e o CI._
- **Status:** Pendente

### 011: Depuração do teste do back-end que falhou
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Informamos que o teste do back-end falhou depois de seguir a entrada 010.
- **O que a IA gerou:** Uma lista de causas prováveis (o módulo nativo `better-sqlite3` não carregar, o `localhost` se comportar diferente no Windows, o teste não terminar, nome de arquivo errado) e uma versão mais robusta do teste, que usa `127.0.0.1` e sempre fecha o servidor. A IA não teve acesso ao erro exato.
- **O que a equipe revisou / alterou:** A equipe encontrou a causa real: a versão instalada do `better-sqlite3` não era suportada pelo Node 20.12.2, então o teste falhava ao carregar o banco de dados (a primeira causa que a IA listou). A equipe fez o downgrade do `better-sqlite3` para a 12.4.1 e o teste agora passa. A versão deve ser fixada sem `^` e registrada no `DECISIONS.md`.
- **Status:** Adaptado (a IA listou a causa entre várias possibilidades; a equipe confirmou e escolheu a correção)

### 012: Fixação da versão do pacote SQLite
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Informamos que o teste falhava por causa de uma versão do `better-sqlite3` não suportada pelo Node 20.12.2, e que o downgrade para a 12.4.1 resolveu.
- **O que a IA gerou:** O conselho de fixar a versão exata sem `^`, versionar o `package-lock.json`, usar `npm ci` entre os colegas, conferir se o CI instala o pacote e registrar o motivo no `DECISIONS.md`. Também atualizou a entrada 011 deste registro com a causa real e a correção.
- **O que a equipe revisou / alterou:** _A ser preenchido pela equipe. Confirme que o `package.json` fixa o `better-sqlite3` na 12.4.1 e que o CI o instala corretamente._
- **Status:** Pendente

### 013: Mensagens de commit das fases de configuração
- **Data:** 24/11/2026
- **Quem:** Tech Lead
- **Ferramenta:** Claude (Claude Sonnet 5.5, chat do claude.ai)
- **Prompt / objetivo:** Perguntamos qual mensagem de commit usar depois de concluir os arquivos da raiz e a configuração do back-end.
- **O que a IA gerou:** Duas mensagens no padrão Conventional Commits (`chore: add gitignore and nvmrc` e `feat(backend): scaffold express server with health endpoint and sqlite`), uma verificação com `git status` para não versionar `node_modules` nem o arquivo do banco, e um pequeno guia do formato das mensagens.
- **O que a equipe revisou / alterou:** _A ser preenchido pela equipe._
- **Status:** Pendente

### 014: Depuração e layout responsivo do front-end
- **Data:** 25/11/2026
- **Quem:** Matheus Epifanio de Souza (Presentation Lead)
- **Ferramenta:** OpenAI Codex (assistente de programação)
- **Prompt / objetivo:** Pedimos ajuda para descobrir por que o localhost abria em branco e, depois, para adaptar o layout a desktop e celular e trocar o campo curto por uma área de anotação preparada para uma integração futura com IA, ainda sem conectar a IA.
- **O que a IA gerou:** A análise do front encontrou uma divergência: `App.jsx` importava `BreaksView`, mas `BreaksView.jsx` exportava uma cópia de `GardenView`; foi criada uma tela própria de pausas. O front foi adaptado a diferentes telas, com layout desktop ocupando a janela e sem barra de rolagem da página em larguras de desktop. O campo de anotação virou uma área de texto de até 1.000 caracteres com contador, e o rascunho é mantido ao trocar de aba. O título e o idioma da página também foram atualizados. Nenhuma integração com IA foi adicionada.
- **O que a equipe revisou / alterou:** Matheus confirmou que a versão para celular ficou boa e pediu que o desktop ocupasse a tela toda sem rolagem. O layout desktop foi ajustado para atender a esse pedido. O build de produção concluiu com sucesso após as mudanças; a equipe ainda deve conferir a aparência do desktop nos tamanhos de tela que pretende usar.
- **Status:** Adaptado

### 015: Integração do chat com Gemini para apoio estudantil
- **Data:** 25/11/2026
- **Quem:** Matheus Epifanio de Souza (Presentation Lead)
- **Ferramenta:** OpenAI Codex (assistente de programação)
- **Prompt / objetivo:** Perguntamos como configurar com segurança uma chave da API do Gemini e conectar um chat acolhedor em português, no front, a um prompt no servidor. A companhia deve sugerir ações pequenas e opcionais para a rotina no campus e indicar os contatos profissionais da seção Apoio quando a pessoa estiver passando por um momento difícil.
- **O que a IA gerou:** Criou a tela “Conversa” e a rota `POST /api/chat` usando o `fetch` nativo do Node e a API do Google Gemini. O prompt fixo fica no servidor; o tamanho das mensagens e do histórico é limitado; a chave não vai para o navegador; e o back retorna orientações de apoio em mensagens de sofrimento ou risco urgente. Também adicionou `backend/.env.example`, carregamento local do `.env` pelo Node e proxy `/api` do Vite. A interface pede que a pessoa não compartilhe dados que a identifiquem.
- **O que a equipe revisou / alterou:** Matheus explicou o tom e deu exemplos para a companhia (como perguntar se há um bebedouro por perto), além de pedir a indicação de contatos profissionais em momentos de sofrimento. O prompt foi limitado para evitar diagnósticos, não presumir que a IA conhece o campus e distinguir apoio emocional de emergências. Nenhuma chave real foi compartilhada ou versionada. Os builds do front e do back passaram. Uma verificação posterior mostrou que a chave configurada não é válida e que o fallback do provider permanece ativo até sua substituição.
- **Status:** Adaptado (código implementado; chamada ao Gemini pendente de uma chave local válida)

### 016: Configuração do Vitest e testes essenciais do front-end
- **Data:** 25/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** GitHub Copilot no VS Code
- **Prompt / objetivo:** Pedimos uma análise dos testes e, depois, solicitamos apenas os testes Vitest mais necessários para o front-end.
- **O que a IA gerou:** Um plano de testes focado, a configuração do Vitest para o projeto Vite, a configuração do Testing Library, cinco testes de integração em `src/App.test.jsx` e ajustes no script e nas dependências do projeto. Os testes cobrem navegação entre telas, envio e feedback do check-in, navegação automática para apoio em humor baixo, registro de pausas e tratamento de erro da API de conversa.
- **O que a equipe revisou / alterou:** A equipe manteve o Vitest em vez do Jest porque o projeto usa Vite e limitou a suíte aos comportamentos de maior valor do MVP. Vitest 5 e jsdom 29 foram substituídos por versões compatíveis com Node 20 (Vitest 3.2.4 e jsdom 26.1.0). A configuração dos testes inclui limpeza do DOM e uma adaptação de `scrollIntoView` para o ambiente de navegador simulado. Asserções e seletores de navegação foram ajustados para evitar correspondências duplicadas de texto e consultas ambíguas. A suíte final passou com cinco testes.
- **Status:** Adaptado

### 017: Reidentificação como EntrePausas e ajustes da experiência visual
- **Data:** 26/11/2026
- **Quem:** Matheus Epifanio de Souza (Presentation Lead)
- **Ferramenta:** OpenAI Codex (assistente de programação)
- **Prompt / objetivo:** Ao longo da conversa, pedimos para trocar a integração de Claude para Gemini sem alterar as versões de Node ou Vite; aproximar o front das referências visuais, incluindo adaptação para celular; encaminhar a raiz do back-end local para o front do Vite; ajustar a navegação lateral ao passar o mouse; criar um menu móvel compacto; implementar tema escuro; corrigir a legibilidade nesse tema; e renomear o produto para EntrePausas e a assistente Gemini para Interlude.
- **O que a IA gerou:** Atualizou o texto de privacidade do chat e removeu o SDK Anthropic não usado. Refez a camada visual, acrescentou telas locais de água, diário, metas, sono e estudos, criou navegação expansível no desktop e menu flutuante no celular, com alternância de tema persistida no navegador. A raiz do servidor local passou a redirecionar para o Vite em desenvolvimento e o servidor continua servindo `frontend/dist` em produção. A marca foi atualizada no front e nos READMEs/decisões; o prompt do Gemini agora identifica a assistente como Interlude, e as chaves de armazenamento foram migradas preservando valores anteriores. Nenhuma versão de Node ou Vite foi alterada.
- **O que a equipe revisou / alterou:** A pessoa solicitou ajustes sucessivos de responsividade, expansão/recolhimento do menu, destaque de hover, bordas quadradas do cabeçalho inicial, tema escuro, cor verde do botão móvel e contraste do texto. A implementação foi refinada conforme esse feedback. A compilação do front não foi confirmada nesta conversa porque o processo ficou sem saída e precisou ser interrompido.
- **Status:** Adaptado

### 018: Documentação alinhada ao projeto funcional
- **Data:** 26/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** Copilot SDK
- **Prompt / objetivo:** Atualizar a documentação do projeto para refletir a aplicação implementada e registrar claramente o workflow de CI funcional.
- **O que a IA gerou:** Atualizou os READMEs do projeto em inglês e português, criou READMEs na raiz, atualizou o README do front-end e corrigiu nas decisões o status da implementação, a quantidade de testes, as rotas da API e as seções de CI/CD.
- **O que a equipe revisou / alterou:** O código foi verificado localmente antes da atualização: 8 testes do back-end e 5 do front-end passam, ambos os linters passam e ambos os builds passam. A equipe deve manter a chave do Gemini e o status do provedor ao vivo como informações específicas do ambiente, nunca como segredo versionado.
- **Status:** Adaptado

### 019: PostgreSQL por conta, conversa persistente e atualização da documentação
- **Data:** 27/11/2026
- **Quem:** Matheus Epifanio de Souza (Presentation Lead)
- **Ferramenta:** OpenAI Codex (assistente de programação)
- **Prompt / objetivo:** Perguntou como funcionariam o cadastro aberto e a persistência no Render, pediu que a Interlude mantivesse o histórico e usasse os dados semanais da conta, solicitou trazer somente `docs/` da `main` e, depois, alinhar a documentação às versões atuais de Node/Vite e registrar mudanças que ainda não estavam documentadas.
- **O que a IA gerou:** Adicionou uma migração PostgreSQL para mensagens de chat por conta, rotas para carregar e apagar o histórico da conta autenticada, persistência das conversas no servidor e um resumo compacto dos últimos sete dias (check-ins, pausas, água, sono, hábitos e foco) enviado ao Gemini. O texto do Diário fica fora do contexto enviado ao Gemini. A tela restaura as mensagens salvas, oferece apagar o histórico e informa quais dados são enviados. Atualizou os READMEs e as decisões bilíngues para descrever contas, PostgreSQL, SMTP, configuração no Render e as versões de Node/Vite do projeto. Documentou o SMTP do Gmail como alternativa ao Brevo, o bloqueio de portas SMTP no Render Free, a alternativa SMTP pela porta 2525 e APIs HTTPS. Incluiu um exemplo de Mailjet para Render Free com variáveis SMTP e validação do remetente.
- **O que a equipe revisou / alterou:** A pessoa confirmou que Node 20.12.2 deve ser mantido e que o Vite precisa continuar na linha compatível Vite 5. A pasta `docs/` foi sincronizada com o commit buscado da `main` e depois corrigida para refletir esta branch. O SMTP pela porta 2525 não foi testado. Nenhum teste ou envio real por SMTP/Gemini foi verificado nesta atualização; ainda falta configurar credenciais reais no Render.
- **Status:** Adaptado; verificação local e em produção pendente

### 020: Status da documentação e comportamento dos links de apoio
- **Data:** 27/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** Copilot SDK no VS Code
- **Prompt / objetivo:** Pedimos para revisar e atualizar a documentação do projeto, incluindo esclarecer se os recursos do SAMU 192 e do CVV 188 realmente fazem ligações.
- **O que a IA gerou:** Atualizou a documentação bilíngue do projeto e o README do front-end para refletir a arquitetura atual com PostgreSQL por conta, a quantidade atual de testes, o lembrete apenas manual e o comportamento dos links telefônicos. Os links do CVV e do SAMU usam `tel:`, exigem uma ação da pessoa e um aplicativo de chamadas compatível; o app não liga nem aciona serviços de emergência automaticamente.
- **O que a equipe revisou / alterou:** Confirmou o comportamento em `SupportView.jsx` e `ChatView.jsx`. Um `npm ci` limpo no front-end restaurou a versão do Vite registrada no lockfile (5.4.21); build e testes do front passaram, assim como testes, lint e build do back-end. O envio SMTP, chamadas reais ao Gemini e implantação em produção ainda não foram verificados.
- **Status:** Adaptado

### 021: Alternância de visibilidade da senha na tela de login
- **Data:** 27/11/2026
- **Quem:** João Queiros
- **Ferramenta:** Copilot SDK no VS Code
- **Prompt / objetivo:** Melhorar a experiência da tela de login com senha oculta por padrão e um botão para revelar/ocultar, sem alterar a autenticação. Durante as iterações visuais, foram solicitadas diferentes versões de mascote com base em referências e, por fim, a remoção do mascote.
- **O que a IA gerou:** Adicionou ícones de olho ao campo de senha existente, alternando entre os tipos `password` e `text`. A lógica e as chamadas de autenticação foram preservadas. Acrescentou uma verificação ao teste de login para os estados oculto e revelado. As versões temporárias do mascote foram removidas; a tela final não tem mascote.
- **O que a equipe revisou / alterou:** A equipe confirmou a branch `feat/entrepausas-postgres-auth` e pediu que as alterações fossem enviadas ao GitHub. O commit `a6b9c82` foi criado e enviado. Lint e build do front-end passaram. A suíte de testes não pôde ser executada porque o `jsdom` local estava na versão 29.1.1, enquanto o projeto requer a linha 26 (`^26.1.0`); a execução falhou ao carregar uma dependência CommonJS/ESM.
- **Status:** Adaptado; autenticação preservada; testes pendentes após corrigir as dependências locais

### 022: Refinamento dos prompts da Interlude e das dicas do check-in
- **Data:** 27/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** Copilot SDK no VS Code
- **Prompt / objetivo:** Perguntamos se o system prompt da Interlude atende ao briefing do MVP de bem-estar estudantil e pedimos instruções mais claras para dicas alinhadas ao check-in, linguagem gentil, pausas curtas no campus e encaminhamento para apoio real sem conduzir atendimento.
- **O que a IA gerou:** Revisou o prompt da conversa para explicitar o papel da assistente, o uso factual do check-in e do resumo semanal, respostas breves, uma sugestão opcional de pausa, limites não clínicos e encaminhamento para apoio. Refinou também o prompt das dicas do check-in e os textos alternativos para evitar ordens e várias tarefas na mesma sugestão. Humor baixo continua encaminhando para recursos de apoio sem gerar dica livre.
- **O que a equipe revisou / alterou:** Conferiu o comportamento com os caminhos de humor baixo e apoio urgente do servidor. A anotação livre do check-in não é enviada ao gerador de dicas. A equipe ainda precisa revisar respostas reais do Gemini antes da apresentação; não foi feita uma chamada ao Gemini nesta mudança.
- **Status:** Adaptado; revisão humana das respostas geradas pendente

### 023: Remoção da área de Estudos
- **Data:** 28/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** GitHub Copilot no VS Code
- **Prompt / objetivo:** Matheus pediu a remoção da área de Estudos, pois ela não será integrada ao projeto, e solicitou que a documentação em `docs/` refletisse esse novo escopo.
- **O que a IA gerou:** Removeu a aba e a rota de Estudos, a importação e a renderização do `StudyView` e os arquivos-fonte `StudyView.jsx` e `StudyView.css`. Atualizou os testes da navegação do front-end e alinhou a documentação bilíngue ao escopo final da apresentação. Os registros históricos de estudos permanecem intactos e não são importados nem acessíveis pela aplicação.
- **O que a equipe revisou / alterou:** A interface ativa não oferece mais Estudos, e os registros antigos arquivados permanecem preservados em vez de serem apagados.
- **Status:** Adotado

### 024: Melhoria visual da tela de login móvel
- **Data:** 28/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** GitHub Copilot no VS Code
- **Prompt / objetivo:** Melhorar visualmente a tela de login em celulares, mantendo intacto o layout desktop.
- **O que a IA gerou:** Atualizou somente os pontos de interrupção móveis da autenticação em `frontend/src/styles/theme.css`. O banner ilustrado ganhou uma composição móvel maior e mais legível, e o formulário, os campos, os links, o texto de privacidade e os espaçamentos da área segura foram ajustados para larguras de 760 px e 420 px. Os estilos desktop da autenticação e as telas após o login não foram alteradas.
- **O que a equipe revisou / alterou:** Matheus conferiu o resultado móvel e confirmou que a tela de login ficou melhor.
- **Status:** Adotado

### 025: Correção do progresso diário de água
- **Data:** 28/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** GitHub Copilot no VS Code
- **Prompt / objetivo:** Investigar por que um registro de água não aumentava o total diário nem a porcentagem da meta.
- **O que a IA gerou:** Adicionou normalização de datas em `frontend/src/components/PersonalViews.jsx` para timestamps ISO, datas do PostgreSQL e datas brasileiras. O total do dia usa `date` e recorre a `created_at`; um teste confirma que 250 ml atualizam o total e a porcentagem imediatamente.
- **O que a equipe revisou / alterou:** O caso de progresso de hidratação passou na suíte anterior de 14 testes.
- **Status:** Adotado

### 026: Normalização dos dados semanais e salvamento de humor baixo
- **Data:** 28/11/2026
- **Quem:** Matheus Epifanio de Souza
- **Ferramenta:** GitHub Copilot no VS Code
- **Prompt / objetivo:** Conferir se água e sono atualizam a tela semanal e garantir que humor ou energia baixos sejam salvos sem redirecionar automaticamente para Apoio.
- **O que a IA gerou:** Adicionou normalização de datas em `frontend/src/components/GardenView.jsx` para o total semanal de água e o registro de sono de hoje. Removeu o redirecionamento automático para Apoio após o check-in em `frontend/src/App.jsx`. Preservou o encaminhamento para Apoio apenas na conversa. Acrescentou cobertura de água/sono semanal e humor baixo.
- **O que a equipe revisou / alterou:** Check-ins baixos são salvos e permanecem na tela inicial. A suíte do front-end tem 15 testes e a do back-end tem 11 testes.
- **Status:** Adotado

## Notas de revisão

_Use esta seção para observações da equipe. Rascunho de observações da conversa até aqui, para a equipe confirmar ou editar:_

- A primeira sugestão de stack da IA assumia versões de ferramentas mais novas do que as máquinas do laboratório suportam. As mensagens de erro reais (CLI do Prisma, verificação de versão do Node) mostraram isso.
- Um comando que a IA deu para o Prisma era de uma versão desatualizada, então comandos vindos da IA devem ser conferidos com a documentação atual e com a nossa versão real do Node.
- Os prompts e o tom dos textos alternativos foram refinados na entrada 021; a equipe ainda precisa testar respostas reais e revisá-las antes da demo.
