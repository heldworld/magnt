<div align="center">

<img src="../assets/magnt-logo.png" alt="Logo do magnt: Reverse Engineer Anything" width="200">

# magnt: Faça engenharia reversa de qualquer coisa

**Viu uma funcionalidade de que gostou? Entenda como ela funciona, até o nível binário.**

Pergunte ao seu agente de programação sobre um aplicativo, um jogo ou um site. O magnt deixa o agente olhar por dentro,<br />
explicar como uma funcionalidade funciona, mostrar as evidências e criar uma versão para o seu projeto.

[![Estrelas no GitHub](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![Licença MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · [Tiếng Việt](README_vi.md) · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · **Português (Brasil)** · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Comece agora" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Seu agente de programação pergunta ao magnt o que /usr/bin/true faz. O magnt abre o programa no Hopper, encontra o ponto de entrada em 0x100000368 e mostra as duas instruções: mov w0, #0x0 e ret. O programa informa sucesso e termina." width="1000" />

<sub>O magnt abrindo um programa real no Hopper para um agente. A resposta vem acompanhada das instruções que a sustentam.</sub>

</div>

## O que o magnt faz

Viu uma funcionalidade em um aplicativo que gostaria de ter no seu próprio
produto? Peça ao seu agente para investigá-la com o magnt. Ele pode inspecionar o
aplicativo sem o código-fonte, explicar como a funcionalidade funciona,
apresentar as evidências e criar uma versão para o seu projeto.

O magnt conecta seu agente a ferramentas para inspecionar binários nativos,
aplicativos JavaScript e Electron, assemblies .NET e sites. Você também pode
usar as mesmas ferramentas pelo terminal. A análise acontece no seu computador,
e os resultados incluem as evidências e limitações por trás de cada conclusão.

## Primeiros passos

Com o [Node.js](https://nodejs.org/) instalado,
execute este comando em uma pasta confiável fora do projeto que você vai
analisar:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Escolha seu agente, aprove o plano de configuração e reinicie o agente. A
configuração faz antes um backup das suas configurações atuais. A análise
nativa pode usar Hopper, Ghidra, IDA ou Kuna, se você tiver algum deles; a
configuração pode instalar o Hopper para você depois de pedir sua permissão.
Depois, experimente [sua primeira investigação](../getting-started/mcp-prompts.md).

Para atualizar mais tarde, execute `magnt update` e depois `magnt setup`, ou peça
ao seu agente para atualizar o magnt. Obtenha o magnt somente neste repositório.

A configuração funciona com os [agentes compatíveis](../getting-started/installation.md#supported-agents);
outros agentes que oferecem suporte a servidores MCP locais podem usar o
[registro manual](../getting-started/installation.md#mcp-registry). O
[guia de instalação](../getting-started/installation.md) também explica
atualizações e solução de problemas.

## Casos de uso

### Jogo do dinossauro: mude a velocidade do jogo

<img src="../assets/readme/dino.jpg" alt="O jogo do dinossauro reconstruído no meio de um pulo, com um controle deslizante de velocidade, ao lado da resposta do agente: a velocidade começa em 6 e aumenta 0,001 a cada atualização, enquanto estiver abaixo de 13." width="800" />

Encontre a regra que acelera o jogo e depois reconstrua-o com um controle
deslizante de velocidade.

### Notion: acompanhe uma cópia da página até a ámagnt de transferência

<img src="../assets/readme/notion.jpg" alt="O caminho da ação de copiar do Notion, da página, passando pelo preload e pelo processo principal, até a ámagnt de transferência do Electron, ligados pelo canal notion:clipboard:write." width="800" />

Acompanhe, passo a passo, como o aplicativo de desktop do Notion copia texto e
HTML, com o código de cada etapa.

### Aegis: reconstrua os códigos de login de um aplicativo Android

<img src="../assets/readme/aegis.jpg" alt="Uma demonstração que transforma um horário em um bloco de 30 segundos e um código de seis dígitos, ao lado da resposta do agente: o aplicativo combina o número do bloco com a chave da conta." width="800" />

Descubra como o autenticador Aegis gera seus códigos de login de seis dígitos e
depois reconstrua o cálculo com um relógio que você pode ajustar.

### DX-Ball: recupere a panorâmica do som de um jogo

<img src="../assets/readme/dx-ball.jpg" alt="O cálculo de panorâmica do som do DX-Ball, da função em 0x00406400 até um código C mantido e verificado contra 3.205 casos do original." width="800" />

Recupere como a posição de um tijolo define de que lado você ouve a batida e
compare o C reconstruído com o original em 3.205 casos.
[Repositório da reconstrução](https://github.com/N0zoM1z0/dx-ball)

### CTF: resolva um verificador de flag

<img src="../assets/readme/ctf.jpg" alt="Uma das máscaras do verificador de flag selecionando uma única posição, ao lado da resposta do agente: 26 máscaras geram 26 equações, e resolvê-las revela a flag." width="800" />

Encontre as verificações do desafio masked squares do DownUnderCTF, transforme-as
em equações e confirme a flag com o programa original.

### TH04: recupere os anéis de projéteis de um jogo de DOS

<img src="../assets/readme/th04.jpg" alt="Dois anéis de 16 projéteis, um fixo e outro mirado no jogador, espaçados em 16 unidades de ângulo." width="800" />

Descubra como o jogo de PC-98 distribui um anel de projéteis e o mira no
jogador.
[Repositório da reconstrução](https://github.com/N0zoM1z0/th04)

Usou o magnt em algo interessante? Compartilhe em uma
[issue](https://github.com/heldworld/rea/issues) ou em um
[pull request](https://github.com/heldworld/rea/pulls), com o alvo, a sua
pergunta e o que você descobriu.

## Como o magnt funciona

1. **Você pergunta** ao seu agente sobre um aplicativo, um jogo ou um site no
   seu computador.
2. **O magnt olha por dentro** para o seu agente, usando ferramentas como Hopper,
   Ghidra ou IDA, e encontra o código por trás da funcionalidade.
3. **Seu agente lê as evidências**: o código, onde ele é usado e o que ainda é
   desconhecido. Ele pode fazer novas perguntas ao magnt.
4. **Seu agente usa o que aprendeu** para explicar a funcionalidade ou para
   criar e testar uma versão para o seu projeto.

Os agentes se conectam ao magnt por MCP, e a ferramenta de linha de comando
executa os mesmos passos.

<a id="current-status"></a>

## O que você pode analisar

O magnt cobre binários nativos, aplicativos JavaScript e Electron, sites,
assemblies .NET, aplicativos Android, firmware e atividade de execução e de
rede gravada. Consulte os
[formatos aceitos e requisitos](../reference/supported-targets.md) e os
[guias](../README.md).

Seu agente também pode olhar dentro de um programa enquanto ele roda, por
exemplo para ler a memória dele, com o Frida ou, no Linux, com o GDB ou o Rizin.

<a id="choosing-a-deep-analysis-provider"></a>

Para descompilação nativa, escolha um provedor compatível com o formato do seu
alvo e com o sistema operacional do seu computador. Consulte
[como escolher um provedor de análise profunda](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Já usa Ghidra ou IDA? Veja [usar Ghidra ou IDA com um agente de IA](../providers/ida-provider.md).

## O que mais vem junto

- **Uma ferramenta de linha de comando.** Execute a mesma análise pelo
  terminal, por exemplo
  `magnt analyze-javascript-application /path/to/app --json`.
  Consulte o [guia de CLI e Evidence](../getting-started/cli.md).
- **Ambientes de prática para agentes.** Crie uma cópia local de uma sessão web
  gravada ou de um aplicativo de desktop Linux para que um agente possa praticar
  uma tarefa e verificar o resultado. Consulte
  [Criar um ambiente de RL](../agent-environments.md).

## Documentação

- [Instalação e configuração](../getting-started/installation.md): registro de agentes, configuração de provedores, atualizações e desinstalação.
- [Prontidão e solução de problemas](../getting-started/installation.md#check-readiness-for-your-task): diagnostique um agente ou mecanismo de análise.
- [CLI e Evidence](../getting-started/cli.md): comandos, seleção de provedores, snapshots, importação/exportação e códigos de saída.
- [Contratos MCP](../reference/mcp-contracts.md) e [prompts para agentes](../getting-started/mcp-prompts.md): resultados das ferramentas, sessões e investigações guiadas.
- [Catálogo de ferramentas](../reference/mcp-contracts.md#generated-catalog): inventário gerado de ferramentas, provedores e comandos da CLI.

Relate vulnerabilidades conforme o [SECURITY.md](../../SECURITY.md).

## Contribuir

Sua ajuda com o magnt é muito bem-vinda! [Abra uma issue](https://github.com/heldworld/rea/issues)
para relatar um bug ou sugerir uma funcionalidade, ou
[envie um pull request](https://github.com/heldworld/rea/pulls) para melhorar o
código ou a documentação. Consulte o [CONTRIBUTING.md](../../CONTRIBUTING.md)
para configurar o ambiente de desenvolvimento e as verificações, e o
[guia de testes](../development/testing.md) para os fluxos de verificação.

Obrigado a todos que usam o magnt, relatam bugs, testam versões e contribuem com
correções.

## Aviso legal

Consulte o [DISCLAIMER.md](../../DISCLAIMER.md) para orientações sobre o uso
responsável.

A posição do projeto sobre uso ilegal ou não autorizado abrange todas as versões
do magnt, canais de distribuição e plataformas; cada cópia mantém as licenças
aplicáveis.

O magnt destina-se à pesquisa, à educação, à interoperabilidade, à preservação de
software e à análise de software que você possui ou está autorizado a examinar,
dentro da lei.

## Licença

[MIT](../../LICENSE)

O código escrito pelos autores do magnt é licenciado sob a MIT. Materiais de terceiros mantêm
suas próprias licenças e avisos de direitos autorais; consulte os
[avisos de terceiros](../../THIRD_PARTY_NOTICES.md) para ver o inventário de
dependências, os textos de licença preservados e os termos das ferramentas
externas.

**Você precisa obter legalmente as ferramentas comerciais e ter autorização
para usá-las**, incluindo os descompiladores IDA Pro / Hex-Rays, o Hopper e o
JEB, de acordo com as licenças aplicáveis. O magnt não concede nenhuma licença,
chave ou direito de ativação de ferramentas. Versões de avaliação e
demonstração continuam sujeitas aos termos dos fornecedores, incluindo
restrições de usuários, recursos, automação e compartilhamento de resultados.
Cópias crackeadas, chaves roubadas, compartilhamento não autorizado de chaves
e a burla de restrições de licença não são autorizados. Estas orientações não
alteram a licença MIT nem as licenças de terceiros.
