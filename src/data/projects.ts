import { LocalizedText } from './i18n';

export type ProjectCategory = 'embedded' | 'systems' | 'iot' | 'fundamentals';

export interface Project {
  id: string;
  repoName: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  primaryLanguage: string;
  tags: string[];
  githubUrl: string;
  hardware?: LocalizedText;
  toolchain?: string[];
  highlights?: LocalizedText[];
  visualStyle?: 'default' | 'vt100';
}

export const PROJECTS: Project[] = [
  {
    id: 'msp430nes',
    repoName: 'msp430nes',
    title: {
      en: 'msp430nes — NES Emulator on an MSP430FR5994',
      pt: 'msp430nes — Emulador de NES em um MSP430FR5994',
    },
    tagline: {
      en: 'A full NES emulator on a 16 MHz, 8 KB-SRAM microcontroller, streaming the picture over UART as coloured Unicode terminal graphics.',
      pt: 'Um emulador de NES completo em um microcontrolador de 16 MHz com 8 KB de SRAM, transmitindo a imagem via UART como gráficos Unicode coloridos no terminal.',
    },
    description: {
      en: 'The LaunchPad does everything: 6502 CPU, picture processing, rendering and input. The picture is encoded as 256-colour ANSI Unicode octant characters and sent over a 1 Mbaud UART to a plain terminal, which also sends the keyboard back. No PC-side software is needed beyond the terminal. Runs Mapper 0 (NROM) games at 94–100% of real speed; work in progress (no sound yet).',
      pt: 'O LaunchPad faz tudo: CPU 6502, processamento de imagem, renderização e entrada. A imagem é codificada em caracteres Unicode octantes ANSI de 256 cores e enviada por uma UART de 1 Mbaud a um terminal comum, que também devolve o teclado. Nenhum software no PC além do terminal. Roda jogos Mapper 0 (NROM) a 94–100% da velocidade real; em desenvolvimento (ainda sem som).',
    },
    category: 'embedded',
    featured: true,
    year: '2026',
    primaryLanguage: 'C',
    tags: ['MSP430FR5994', 'Emulation', '6502', 'MSP430X Assembly', 'ANSI Terminal Graphics'],
    githubUrl: 'https://github.com/joaogpd/msp430nes',
    hardware: {
      en: 'TI MSP-EXP430FR5994 LaunchPad (16 MHz, 8 KB SRAM, 256 KB FRAM) + FTDI USB-serial at 1 Mbaud',
      pt: 'TI MSP-EXP430FR5994 LaunchPad (16 MHz, 8 KB SRAM, 256 KB FRAM) + FTDI USB-serial a 1 Mbaud',
    },
    toolchain: ['TI Code Composer Studio 12.5', 'TI v21.6.1.LTS', 'MSP430X Assembly', 'Python tooling', 'GCC host test harness'],
    highlights: [
      {
        en: 'Hand-written MSP430X assembly 6502 core (about 30 MSP430 cycles per 6502 instruction) with the 6502 registers kept in MSP430 registers, plus a C reference core.',
        pt: 'Núcleo 6502 escrito à mão em assembly MSP430X (cerca de 30 ciclos do MSP430 por instrução 6502), com os registradores do 6502 mantidos em registradores do MSP430, além de um núcleo de referência em C.',
      },
      {
        en: 'Incremental terminal renderer: only changed cells are sent, and scrolling uses insert/delete-character.',
        pt: 'Renderizador incremental no terminal: só as células alteradas são enviadas e a rolagem usa inserção/remoção de caracteres.',
      },
      {
        en: 'Power-off-safe save states in FRAM with ROM and payload CRCs, and a PC test harness that checks frame-by-frame hashes between CPU core variants.',
        pt: 'Save states em FRAM resistentes a desligamento, com CRC da ROM e dos dados, e um harness de testes no PC que compara hashes quadro a quadro entre variantes do núcleo da CPU.',
      },
    ],
  },
  {
    id: 'msp430drivers',
    repoName: 'msp430drivers',
    title: {
      en: 'MSP430FR5994 Register-Level Drivers & Supercap Logger',
      pt: 'Drivers em Nível de Registrador MSP430FR5994 & Logger com Supercapacitor',
    },
    tagline: {
      en: 'Bare-metal peripheral HAL and power-loss-tolerant FRAM data logger running from a 0.22 F supercapacitor.',
      pt: 'HAL bare-metal de periféricos e data logger em FRAM tolerante a quedas de energia alimentado por supercapacitor de 0,22 F.',
    },
    description: {
      en: 'A clean, register-level driver suite and resilient logging firmware for the TI MSP-EXP430FR5994 LaunchPad. Built to survive abrupt power loss using non-volatile FRAM storage, two-slot atomic checkpointing, and a structured UART command console with machine-mode telemetry support.',
      pt: 'Suíte limpa de drivers em nível de registrador e firmware de logging resiliente para o LaunchPad TI MSP-EXP430FR5994. Projetado para sobreviver a quedas abruptas de energia com memória FRAM não volátil, checkpointing atômico em dois slots e console UART com protocolo em modo máquina.',
    },
    category: 'embedded',
    featured: true,
    year: '2026',
    primaryLanguage: 'C',
    tags: ['MSP430FR5994', 'Bare-Metal C', 'FRAM Checkpointing', 'Supercapacitor', 'UART Protocol'],
    githubUrl: 'https://github.com/joaogpd/msp430drivers',
    hardware: {
      en: 'TI MSP-EXP430FR5994 LaunchPad (16 MHz, 256 KB FRAM, 0.22 F supercapacitor)',
      pt: 'TI MSP-EXP430FR5994 LaunchPad (16 MHz, 256 KB FRAM, supercapacitor de 0,22 F)',
    },
    toolchain: ['TI Code Composer Studio 12.5', 'TI v21.6.1.LTS', 'Register-Level C', 'LaTeX Docs'],
    highlights: [
      {
        en: 'Modular peripheral drivers: hal_common, gpio, cs, pmm, wdt, ref, adc, rtc, timer, crc, and uart.',
        pt: 'Drivers modulares de periféricos: hal_common, gpio, cs, pmm, wdt, ref, adc, rtc, timer, crc e uart.',
      },
      {
        en: 'Two-slot FRAM checkpoint store (ckpt) ensuring atomic state and history persistence across power cycles.',
        pt: 'Armazenamento de checkpoint em dois slots na FRAM (ckpt) garantindo persistência atômica entre ciclos de energia.',
      },
      {
        en: 'Dual-mode UART console supporting both interactive human commands and a documented machine-mode dashboard protocol.',
        pt: 'Console UART em modo duplo, suportando comandos interativos e protocolo documentado em modo máquina para dashboard.',
      },
    ],
  },
  {
    id: 'esp8684-cc1101',
    repoName: 'esp8684-cc1101',
    title: {
      en: 'ESP8684 (ESP32-C2) CC1101 Sub-GHz Radio Driver',
      pt: 'Driver de Rádio Sub-GHz CC1101 para ESP8684 (ESP32-C2)',
    },
    tagline: {
      en: 'Sub-GHz transceiver driver on ESP-IDF bridging wireless telemetry with the MSP430FR5994 logger.',
      pt: 'Driver de transceptor sub-GHz em ESP-IDF conectando telemetria sem fio ao logger MSP430FR5994.',
    },
    description: {
      en: 'C driver implementation for the Texas Instruments CC1101 sub-GHz RF transceiver targeting the Espressif ESP8684 (ESP32-C2) on ESP-IDF v5.2.1. Designed as the companion radio link to communicate with the low-power MSP430FR5994 data logger.',
      pt: 'Implementação em C do driver para o transceptor RF sub-GHz Texas Instruments CC1101 no Espressif ESP8684 (ESP32-C2) com ESP-IDF v5.2.1. Projetado como enlace de rádio complementar para comunicação com o data logger MSP430FR5994.',
    },
    category: 'embedded',
    featured: true,
    year: '2026',
    primaryLanguage: 'C',
    tags: ['ESP32-C2', 'ESP-IDF', 'CC1101', 'Sub-GHz RF', 'SPI'],
    githubUrl: 'https://github.com/joaogpd/esp8684-cc1101',
    hardware: {
      en: 'Espressif ESP8684 (ESP32-C2 RISC-V) + TI CC1101 Sub-GHz Transceiver',
      pt: 'Espressif ESP8684 (ESP32-C2 RISC-V) + Transceptor Sub-GHz TI CC1101',
    },
    toolchain: ['ESP-IDF v5.2.1', 'RISC-V GCC', 'CMake / idf.py', 'SPI Master'],
    highlights: [
      {
        en: 'Cross-platform RF interoperability with the MSP430FR5994 logger firmware.',
        pt: 'Interoperabilidade RF multiplataforma com o firmware do data logger MSP430FR5994.',
      },
      {
        en: 'Clean ESP-IDF component structure with straightforward build, flash, and serial monitor workflow.',
        pt: 'Estrutura limpa de componente ESP-IDF com fluxo direto de compilação, gravação e monitoramento serial.',
      },
    ],
  },
  {
    id: 'msp430fr5994-uart-games',
    repoName: 'msp430fr5994-uart-games',
    title: {
      en: 'MSP430FR5994 UART Terminal Games (mspgame)',
      pt: 'Jogos em Terminal UART no MSP430FR5994 (mspgame)',
    },
    tagline: {
      en: 'Playable games rendered directly by MSP430 firmware over UART in any ANSI/VT100 terminal — zero PC software.',
      pt: 'Jogos renderizados diretamente pelo firmware do MSP430 via UART em qualquer terminal ANSI/VT100 — sem software no PC.',
    },
    description: {
      en: 'Games running natively on a 16 MHz TI MSP430FR5994 microcontroller and rendered over backchannel UART (eUSCI_A0) using pure ANSI/VT100 escape sequences. Supports keyboard and LaunchPad button input plus CRC-16 two-slot FRAM checkpointing so progress survives sudden power loss.',
      pt: 'Jogos executados nativamente em um microcontrolador TI MSP430FR5994 de 16 MHz e renderizados pela UART backchannel (eUSCI_A0) usando sequências de escape ANSI/VT100 puras. Suporta entrada via teclado ou botões da placa e persistência em FRAM com CRC-16.',
    },
    category: 'embedded',
    featured: true,
    year: '2026',
    primaryLanguage: 'C',
    tags: ['MSP430FR5994', 'ANSI/VT100', 'UART', 'FRAM CRC-16', 'Bare-Metal C'],
    githubUrl: 'https://github.com/joaogpd/msp430fr5994-uart-games',
    hardware: {
      en: 'TI MSP-EXP430FR5994 LaunchPad (256 KB FRAM, 8 KB SRAM, eUSCI_A0 P2.0/P2.1)',
      pt: 'TI MSP-EXP430FR5994 LaunchPad (256 KB FRAM, 8 KB SRAM, eUSCI_A0 P2.0/P2.1)',
    },
    toolchain: ['TI Code Composer Studio 12.5', 'TI v21.6.1.LTS', 'ANSI/VT100 Escape Codes', 'PowerShell / Batch'],
    highlights: [
      {
        en: 'Zero host-side dependencies: plug in USB and open any standard VT100 serial terminal.',
        pt: 'Zero dependências no host: basta conectar via USB e abrir qualquer terminal serial VT100.',
      },
      {
        en: 'Power-loss-safe save state using two-slot FRAM checkpointing protected with hardware CRC-16.',
        pt: 'Persistência segura contra queda de energia com checkpointing em dois slots na FRAM protegido por CRC-16.',
      },
      {
        en: 'Dual input support combining terminal keystrokes with physical LaunchPad S1/S2 buttons.',
        pt: 'Suporte duplo de entrada combinando teclas do terminal com os botões físicos S1/S2 do LaunchPad.',
      },
    ],
    visualStyle: 'vt100',
  },
  {
    id: 'SchedulerVTimer',
    repoName: 'SchedulerVTimer',
    title: {
      en: 'SchedulerVTimer — Task Scheduler & Virtual Timers',
      pt: 'SchedulerVTimer — Escalonador de Tarefas & Timers Virtuais',
    },
    tagline: {
      en: 'Platform-agnostic task-based scheduler and hardware virtual timers designed for intermittent computing.',
      pt: 'Escalonador orientado a tarefas independente de plataforma e timers virtuais voltados à computação intermitente.',
    },
    description: {
      en: 'A lightweight C library separating a platform-agnostic task-based scheduler from modular hardware timer backends (implemented and verified on both MSP430FR59xx and ATmega328P). Task-based encapsulation enables forward execution progress in energy-harvesting and intermittent systems.',
      pt: 'Biblioteca leve em C que separa um escalonador de tarefas agnóstico de plataforma de backends modulares de timer em hardware (implementados e validados no MSP430FR59xx e ATmega328P). O encapsulamento em tarefas curtas favorece o progresso de execução em sistemas intermitentes.',
    },
    category: 'embedded',
    featured: true,
    year: '2023',
    primaryLanguage: 'C',
    tags: ['Task Scheduler', 'Virtual Timers', 'Intermittent Computing', 'MSP430', 'ATmega328P'],
    githubUrl: 'https://github.com/joaogpd/SchedulerVTimer',
    hardware: {
      en: 'TI MSP430FR59xx & Microchip ATmega328P (Arduino) + Portable Desktop C',
      pt: 'TI MSP430FR59xx e Microchip ATmega328P (Arduino) + C portátil em desktop',
    },
    toolchain: ['MSP430-GCC 9.3.1', 'TI Code Composer Studio 12', 'Arduino IDE 2.0'],
    highlights: [
      {
        en: 'Clean architectural split between portable task queue/scheduler and swappable timer_component backends.',
        pt: 'Separação arquitetural limpa entre a fila/escalonador portável e backends substituíveis de timer_component.',
      },
      {
        en: 'Short, postable task execution model directly aligned with intermittent computing patterns.',
        pt: 'Modelo de execução baseado em tarefas curtas diretamente alinhado a padrões de computação intermitente.',
      },
    ],
  },
  {
    id: 'HTTPWebServer',
    repoName: 'HTTPWebServer',
    title: {
      en: 'Multithreaded HTTP Web Server in C',
      pt: 'Servidor Web HTTP Multithread em C',
    },
    tagline: {
      en: 'Concurrent UNIX/POSIX HTTP server written from scratch in C handling HTTP POST requests.',
      pt: 'Servidor HTTP concorrente em UNIX/POSIX escrito do zero em C com suporte a requisições HTTP POST.',
    },
    description: {
      en: 'A multithreaded HTTP web server built in C on top of POSIX sockets and threads for the UNIX Environment Programming course (INF1370) at PUC-Rio. Handles concurrent client connections and HTTP POST payloads with low-level socket management.',
      pt: 'Servidor web HTTP multithread implementado em C sobre sockets e threads POSIX na disciplina Programação no Ambiente UNIX (INF1370) na PUC-Rio. Gerencia conexões concorrentes e payloads HTTP POST diretamente em nível de sistema.',
    },
    category: 'systems',
    featured: true,
    year: '2024',
    primaryLanguage: 'C',
    tags: ['POSIX Threads', 'TCP Sockets', 'HTTP/1.1', 'UNIX', 'C'],
    githubUrl: 'https://github.com/joaogpd/HTTPWebServer',
    hardware: {
      en: 'Linux / UNIX POSIX Environment',
      pt: 'Ambiente Linux / UNIX POSIX',
    },
    toolchain: ['GCC', 'GNU Make', 'POSIX pthreads & sockets'],
    highlights: [
      {
        en: 'Manual HTTP request parsing and response framing over raw TCP sockets.',
        pt: 'Parsing manual de requisições HTTP e montagem de respostas sobre sockets TCP puros.',
      },
      {
        en: 'Multithreaded request concurrency handling HTTP POST submissions.',
        pt: 'Concorrência multithread para processamento simultâneo de requisições HTTP POST.',
      },
    ],
  },
  {
    id: 'GistinhoProject',
    repoName: 'GistinhoProject',
    title: {
      en: 'Gistinho — Hackaday 2023 Halloween Contest',
      pt: 'Gistinho — Concurso de Halloween Hackaday 2023',
    },
    tagline: {
      en: 'Web-controlled animatronic skull & MQTT temperature/humidity node built with Arduino and NodeMCUs.',
      pt: 'Caveira animatrônica controlada via web e nó MQTT de temperatura/umidade feito com Arduino e NodeMCUs.',
    },
    description: {
      en: 'Collaborative hardware & IoT entry for Hackaday’s 2023 Halloween Contest. Combines an Arduino and distributed NodeMCU (Lua) nodes to play spooky sounds, blink RGB LED eyes from a web interface, and stream real-time LM35 temperature and DHT11 humidity telemetry over MQTT.',
      pt: 'Projeto colaborativo de hardware e IoT submetido ao concurso de Halloween 2023 do Hackaday. Combina Arduino e nós NodeMCU (Lua) para reproduzir sons, piscar olhos RGB via interface web e transmitir telemetria de temperatura (LM35) e umidade (DHT11) por MQTT.',
    },
    category: 'iot',
    featured: true,
    year: '2023',
    primaryLanguage: 'C',
    tags: ['Hackaday Contest', 'Arduino', 'NodeMCU', 'Lua', 'MQTT', 'IoT'],
    githubUrl: 'https://github.com/joaogpd/GistinhoProject',
    hardware: {
      en: 'Arduino + NodeMCU (ESP8266) + LM35 & DHT11 Sensors + Audio & RGB Actuators',
      pt: 'Arduino + NodeMCU (ESP8266) + Sensores LM35 e DHT11 + Atuadores de Áudio e RGB',
    },
    toolchain: ['Arduino C/C++', 'NodeMCU Lua', 'MQTT Broker', 'Web Control UI'],
    highlights: [
      {
        en: 'Distributed multi-node IoT architecture separating sensor telemetry and actuation.',
        pt: 'Arquitetura IoT distribuída separando nós de telemetria de sensores e atuação.',
      },
      {
        en: 'Built collaboratively in a 3-person engineering team for an international hardware contest.',
        pt: 'Desenvolvido em equipe de 3 pessoas para um concurso internacional de hardware.',
      },
    ],
  },

  // --- Secondary / Supporting Public Repositories ---
  {
    id: 'arena',
    repoName: 'arena',
    title: {
      en: 'Thread-Safe Arena Allocator in C',
      pt: 'Alocador Arena Thread-Safe em C',
    },
    tagline: {
      en: 'Custom region-based memory allocator with thread-safety primitives for UNIX systems.',
      pt: 'Alocador de memória por região (arena) com primitivas thread-safe para ambiente UNIX.',
    },
    description: {
      en: 'A compact, thread-safe arena allocator implemented in C for UNIX environments, exploring deterministic bulk deallocation and synchronization overhead.',
      pt: 'Alocador arena compacto e thread-safe implementado em C para ambientes UNIX, explorando desalocação determinística em bloco e sincronização.',
    },
    category: 'systems',
    featured: false,
    year: '2024',
    primaryLanguage: 'C',
    tags: ['Memory Management', 'Arena Allocator', 'Concurrency', 'C'],
    githubUrl: 'https://github.com/joaogpd/arena',
  },
  {
    id: 'BME280-MSP430FR59xx',
    repoName: 'BME280-MSP430FR59xx',
    title: {
      en: 'BME280 Sensor Driver for MSP430FR59xx',
      pt: 'Driver do Sensor BME280 para MSP430FR59xx',
    },
    tagline: {
      en: 'SPI port of SparkFun’s BME280 temperature, humidity, and pressure sensor library for TI MSP430FR59xx.',
      pt: 'Port via SPI da biblioteca BME280 da SparkFun (temperatura, umidade e pressão) para a família TI MSP430FR59xx.',
    },
    description: {
      en: 'Port of SparkFun’s BME280 Arduino library targeting the MSP430FR5994 LaunchPad over eUSCI_A3 SPI, built and tested in TI Code Composer Studio 12.',
      pt: 'Port da biblioteca BME280 da SparkFun para o MSP430FR5994 LaunchPad usando SPI eUSCI_A3, compilado e testado no TI Code Composer Studio 12.',
    },
    category: 'embedded',
    featured: false,
    year: '2024',
    primaryLanguage: 'C++',
    tags: ['MSP430FR59xx', 'BME280', 'SPI', 'C++'],
    githubUrl: 'https://github.com/joaogpd/BME280-MSP430FR59xx',
  },
  {
    id: 'INF1018-SoftwareBasico',
    repoName: 'INF1018-SoftwareBasico',
    title: {
      en: '128-bit BigInt & Single-Pass Compiler (INF1018)',
      pt: 'BigInt de 128 bits & Compilador Single-Pass (INF1018)',
    },
    tagline: {
      en: 'Low-level C systems projects from PUC-Rio Systems Software (9.1/10): 128-bit arithmetic & code generation.',
      pt: 'Projetos de baixo nível em C da disciplina Software Básico na PUC-Rio (nota 9,1): aritmética de 128 bits e compilador.',
    },
    description: {
      en: 'Includes a custom 128-bit integer (BigInt) module operating at the byte/bit level and a single-pass compiler for the Simples language developed for INF1018 at PUC-Rio.',
      pt: 'Inclui um módulo de inteiros de 128 bits (BigInt) em nível de bits/bytes e um compilador single-pass para a linguagem Simples desenvolvido em INF1018 na PUC-Rio.',
    },
    category: 'systems',
    featured: false,
    year: '2023',
    primaryLanguage: 'C',
    tags: ['Compiler', 'BigInt 128-bit', 'Low-Level C', 'PUC-Rio'],
    githubUrl: 'https://github.com/joaogpd/INF1018-SoftwareBasico',
  },
  {
    id: 'INF1010-EstruturasDeDadosAvancadas',
    repoName: 'INF1010-EstruturasDeDadosAvancadas',
    title: {
      en: 'Advanced Data Structures in C (INF1010)',
      pt: 'Estruturas de Dados Avançadas em C (INF1010)',
    },
    tagline: {
      en: 'From-scratch C implementations of Huffman coding, binary search trees, graphs, and linked lists (10/10).',
      pt: 'Implementações em C de codificação de Huffman, árvores binárias de busca, grafos e listas encadeadas (nota 10).',
    },
    description: {
      en: 'Complete C implementations of core data structures and algorithms — linked lists, binary trees/BSTs, Huffman compression, and graphs — completed with a 10/10 final grade at PUC-Rio.',
      pt: 'Implementações completas em C de estruturas de dados e algoritmos — listas encadeadas, árvores binárias/ABB, compressão de Huffman e grafos — concluído com nota final 10 na PUC-Rio.',
    },
    category: 'fundamentals',
    featured: false,
    year: '2023',
    primaryLanguage: 'C',
    tags: ['Algorithms', 'Huffman', 'Graphs', 'BST', 'C'],
    githubUrl: 'https://github.com/joaogpd/INF1010-EstruturasDeDadosAvancadas',
  },
  {
    id: 'PyDFA',
    repoName: 'PyDFA',
    title: {
      en: 'PyDFA — Deterministic Finite Automaton Evaluator',
      pt: 'PyDFA — Avaliador de Autômatos Finitos Determinísticos',
    },
    tagline: {
      en: 'Clean Python module for defining, inspecting, and evaluating Deterministic Finite Automata.',
      pt: 'Módulo em Python para definir, inspecionar e avaliar Autômatos Finitos Determinísticos (AFDs).',
    },
    description: {
      en: 'A focused Python class for modeling DFAs, validating individual or batched input strings against formal languages, and inspecting transition tables.',
      pt: 'Classe em Python para modelagem de AFDs, validação de cadeias individuais ou em lote em linguagens formais e inspeção de tabelas de transição.',
    },
    category: 'fundamentals',
    featured: false,
    year: '2023',
    primaryLanguage: 'Python',
    tags: ['Formal Languages', 'DFA', 'Python'],
    githubUrl: 'https://github.com/joaogpd/PyDFA',
  },
];
