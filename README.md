<div align="center">

<img src="docs/assets/magnt-logo.png" alt="magnt: Reverse Engineer Anything logo" width="200">

# magnt: Reverse Engineer Anything

**See a feature you like. Understand how it works, down to the binary level.**

Ask your coding agent about an app, a game or a website. magnt lets it look inside,<br />
explain how a feature works, show the evidence, and build a version for your project.

[![GitHub stars](https://img.shields.io/github/stars/heldworld/magnt?style=flat-square&logo=github)](https://github.com/heldworld/magnt/stargazers)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

<sub>**English** · [简体中文](docs/readme/README_zh.md) · [繁體中文](docs/readme/README_zh-TW.md) · [日本語](docs/readme/README_ja.md) · [한국어](docs/readme/README_ko.md) · [Türkçe](docs/readme/README_tr.md) · [Русский](docs/readme/README_ru.md) · [Tiếng Việt](docs/readme/README_vi.md) · [ไทย](docs/readme/README_th.md) · [Deutsch](docs/readme/README_de.md) · [Español](docs/readme/README_es.md) · [Français](docs/readme/README_fr.md) · [Українська](docs/readme/README_uk.md) · [Polski](docs/readme/README_pl.md) · [Português (Brasil)](docs/readme/README_pt-BR.md) · [العربية](docs/readme/README_ar.md) · [فارسی](docs/readme/README_fa.md) · [Bahasa Indonesia](docs/readme/README_id.md) · [Italiano](docs/readme/README_it.md) · [Ελληνικά](docs/readme/README_el.md) · [മലയാളം](docs/readme/README_ml.md) · [Roman Urdu](docs/readme/README_ur-Latn.md) · [Română](docs/readme/README_ro.md) · [Български](docs/readme/README_bg.md) · [हिन्दी](docs/readme/README_hi.md) · [Nederlands](docs/readme/README_nl.md) · [বাংলা](docs/readme/README_bn.md)</sub>

<a href="docs/getting-started/installation.md"><img alt="Get started" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="docs/assets/readme/hero.jpg" alt="Your coding agent asks magnt what /usr/bin/true does. magnt opens it in Hopper, finds the entry point at 0x100000368, and shows the two instructions: mov w0, #0x0 and ret. The program reports success and exits." width="1000" />

<sub>magnt opening a real program in Hopper for an agent. The answer comes with the instructions behind it.</sub>

</div>

## What magnt does

magnt lets your coding agent inspect software locally when you have the built
artifact or a recording. It returns evidence such as functions, module
relationships, or network requests, along with the limits of what it examined.
Use it through MCP or run an individual analysis from your terminal.

## Get started

With [Node.js](https://nodejs.org/) installed, run this
from a trusted folder outside the project you plan to analyze:

```bash
npm install --global https://github.com/heldworld/magnt/releases/latest/download/magnt.tgz
magnt setup
```

Choose your agent, approve the setup plan, then restart your agent. Setup
backs up your existing configuration first. Native analysis can use Hopper,
Ghidra, IDA or Kuna if you have one; setup can install Hopper for you after
asking. Then try [your first investigation](docs/getting-started/mcp-prompts.md).

To update later, run `magnt update`, then `magnt setup`, or ask your agent to
update magnt. Get magnt only from this repository.

Setup works with the [supported agents](docs/getting-started/installation.md#supported-agents);
other agents that support local MCP servers can use
[manual registration](docs/getting-started/installation.md#mcp-registry). The
[installation guide](docs/getting-started/installation.md) also covers NixOS,
updates and troubleshooting. The Nix package includes Node.js.

## Showcases

### Dinosaur game: change how fast it runs

<img src="docs/assets/readme/dino.jpg" alt="The rebuilt dinosaur game mid-jump with a speed slider, next to the agent's answer: the speed starts at 6 and grows by 0.001 each update while it is below 13." width="800" />

Find the rule that makes the game speed up, then rebuild it with a speed slider.

### Notion: follow a copy from the page to the clipboard

<img src="docs/assets/readme/notion.jpg" alt="The path of Notion's copy action, from the page through the preload and main process to Electron's clipboard, joined by the notion:clipboard:write channel." width="800" />

Trace how Notion's desktop app copies text and HTML, step by step, with the
code at each step.

### Aegis: rebuild an Android app's login codes

<img src="docs/assets/readme/aegis.jpg" alt="A demo that turns a clock time into a 30-second block and a six-digit code, next to the agent's answer: the app mixes the block number with the account key." width="800" />

Find how the Aegis authenticator makes its six-digit login codes, then rebuild
the calculation with a clock you can move.

### DX-Ball: recover a game's sound panning

<img src="docs/assets/readme/dx-ball.jpg" alt="The DX-Ball sound-pan calculation, from the function at 0x00406400 to maintained C code checked against 3,205 original cases." width="800" />

Recover how a brick's position sets where you hear the hit, and check the
rebuilt C against the original in 3,205 cases.
[Reconstruction repository](https://github.com/N0zoM1z0/dx-ball)

### CTF: solve a flag checker

<img src="docs/assets/readme/ctf.jpg" alt="One of the flag checker's masks selecting a single position, next to the agent's answer: 26 masks give 26 equations, and solving them gives the flag." width="800" />

Find the checks in DownUnderCTF's masked squares challenge, turn them into
equations, and confirm the flag with the original program.

### TH04: recover a DOS game's bullet rings

<img src="docs/assets/readme/th04.jpg" alt="Two 16-bullet rings, one fixed and one aimed at the player, spaced 16 angle units apart." width="800" />

Find how the PC-98 game spaces a ring of bullets and aims it at the player.
[Reconstruction repository](https://github.com/N0zoM1z0/th04)

Used magnt on something interesting? Share it in an
[issue](https://github.com/heldworld/magnt/issues) or a
[pull request](https://github.com/heldworld/magnt/pulls) with the target, your
question, and what you found.

## How magnt works

Give your agent a specific target and question, such as which module sends a
request. The agent selects the tools, reads their results, and decides what to
examine next. Ask it to cite the observations it used and call out what remains
unknown. Each CLI invocation runs one command. Save its Evidence to use it in a
later command.

<a id="current-status"></a>

## What you can analyze

magnt covers native binaries, JavaScript and Electron apps, websites, .NET
assemblies, Android apps, firmware, and recorded runtime and network activity.
See [supported targets and requirements](docs/reference/supported-targets.md)
and the [guides](docs/README.md).

Your agent can also look inside a program while it runs, for example to read its
memory, with Frida, or with GDB or Rizin on Linux.

<a id="choosing-a-deep-analysis-provider"></a>

For native decompilation, choose a provider that supports your target format
and host OS. See [choosing a deep analysis provider](docs/reference/supported-targets.md#choosing-a-deep-analysis-provider).
Already use Ghidra or IDA? See [use Ghidra or IDA with an AI agent](docs/providers/ida-provider.md).

## Also in the box

- **A command-line tool.** Run the same analysis from your terminal, for
  example `magnt analyze-javascript-application /path/to/app --json`.
  See the [CLI and Evidence guide](docs/getting-started/cli.md).
- **Practice environments for agents.** Build a local copy of a recorded web
  session or a Linux desktop app so an agent can practice a task and check its
  result. See [Build an RL environment](docs/agent-environments.md).

## Documentation

- [Installation and setup](docs/getting-started/installation.md): agent registration, provider configuration, updates and uninstall.
- [Readiness and troubleshooting](docs/getting-started/installation.md#check-readiness-for-your-task): diagnose one agent or analysis engine.
- [CLI and Evidence](docs/getting-started/cli.md): commands, provider selection, snapshots, import/export and exit statuses.
- [MCP contracts](docs/reference/mcp-contracts.md) and [agent prompts](docs/getting-started/mcp-prompts.md): tool results, sessions and guided investigations.
- [Tool catalog](docs/reference/mcp-contracts.md#generated-catalog): generated inventory of tools, providers and CLI commands.

Report vulnerabilities through [SECURITY.md](SECURITY.md).

## Contributing

We'd love your help with magnt! [Open an issue](https://github.com/heldworld/magnt/issues) to
report a bug or suggest a feature, or [send a pull request](https://github.com/heldworld/magnt/pulls)
to improve the code or docs. See [CONTRIBUTING.md](CONTRIBUTING.md) for
development setup and checks, and the [testing guide](docs/development/testing.md)
for verification lanes.

Thanks to everyone using magnt, reporting bugs, testing builds, and contributing fixes.

## License

[MIT](LICENSE)

magnt-authored code is licensed under MIT. Third-party material retains its own
licenses and copyright notices; see
[Third-party notices](THIRD_PARTY_NOTICES.md) for the dependency inventory,
preserved license texts, and external-tool terms.

**You must legally obtain and be authorized to use commercial tools**, including
IDA Pro / Hex-Rays decompilers, Hopper, and JEB, under their applicable
licenses. magnt grants no tool license, key, or activation entitlement. Trials and
demos remain subject to vendor terms, including user, feature, automation, and
output sharing restrictions. Cracked copies, stolen keys, unauthorized key
sharing, and bypassing license restrictions are not authorized. This guidance
does not amend MIT or third-party licenses.
