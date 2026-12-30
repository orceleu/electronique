title: Série 74HCxx: CIs de portas lógicas e suas funções
description: Guia da família CMOS de alta velocidade 74HCxx. Conheça funções lógicas, portas NAND, inversores e registradores de deslocamento digitais.
image: /74hcxx.png

# 74HCXX

A "série 74HCxx" é uma família popular de circuitos integrados de lógica digital que usa a tecnologia CMOS de alta velocidade (Complementary Metal-Oxide-Semiconductor). Ela pertence à grande série 7400 de CIs lógicos, que inclui várias tecnologias (TTL, LS, HCT etc.). O "xx" representa um número específico que identifica a função lógica do CI (por exemplo, o 74HC00 contém quatro portas NAND de 2 entradas, o 74HC04 contém seis inversores, o 74HC32 contém quatro portas OR de 2 entradas etc.).

### CIs 74HCxx comuns

| CI | Função |
|-----------|----------|
| 74HC00 | Quatro portas NAND de 2 entradas |
| 74HC02 | Quatro portas NOR de 2 entradas |
| 74HC04 | Seis inversores (porta NOT) |
| 74HC08 | Quatro portas AND de 2 entradas |
| 74HC32 | Quatro portas OR de 2 entradas |
| 74HC74 | Dois flip-flops tipo D com preset e clear |
| 74HC138 | Decodificador/demultiplexador de 3 para 8 linhas |
| 74HC139 | Dois decodificadores/demultiplexadores de 2 para 4 linhas |
| 74HC151 | Multiplexador de 8 para 1 |
| 74HC153 | Dois multiplexadores de 4 para 1 |
| 74HC164 | Registrador de deslocamento de 8 bits, entrada serial/saída paralela |
| 74HC165 | Registrador de deslocamento de 8 bits, entrada paralela/saída serial |
| 74HC573 | Oito latches transparentes tipo D (3 estados) |
| 74HC574 | Oito flip-flops tipo D (3 estados) |
| 74HC595 | Registrador de deslocamento de 8 bits com registrador de armazenamento na saída (3 estados) |

Esta tabela mostra alguns dos CIs mais encontrados da série 74HCxx. Existem muitos outros CIs nesta família, com uma grande variedade de funções lógicas para diferentes necessidades da eletrônica digital.

### Características detalhadas da série 74HCxx

## 1. Tecnologia CMOS de alta velocidade (HCMOS)

| Característica | Descrição |
|---------------|-------------|
| Baixo consumo de energia | O consumo estático de corrente muito baixo (quando as entradas não mudam de estado) os torna ideais para aplicações alimentadas por bateria |
| Alta velocidade de comutação | "HC" significa High-speed CMOS: velocidades comparáveis às da TTL 74LS, mantendo as vantagens de consumo da CMOS |
| Ampla faixa de tensão de alimentação | Normalmente de 2 V a 6 V, com mais flexibilidade de projeto que a TTL |
| Alta imunidade a ruído | Melhor imunidade a ruído que a TTL, porque os limiares de entrada são proporcionais à tensão de alimentação |
| Alta impedância de entrada | A impedância de entrada muito alta permite ligar mais entradas a uma única saída (fan-out elevado) |
| Sensibilidade a ESD | Mais sensíveis a descargas eletrostáticas que a TTL: exigem cuidados no manuseio |

## 2. Compatibilidade e funções lógicas

| Característica | Descrição |
|---------|-------------|
| Funções lógicas padrão | Inclui portas básicas (AND, NAND, OR, NOR, XOR, NOT), flip-flops, contadores, registradores de deslocamento, multiplexadores, decodificadores, buffers e transceptores de barramento |
| Compatibilidade de pinos | Projetados com a mesma pinagem de muitos CIs da série TTL 74LS (mas é preciso considerar as diferenças de níveis de tensão) |
| Variantes HCT | A série 74HCTxx tem limiares de entrada compatíveis com TTL e mantém os níveis de saída CMOS |

## 3. Características elétricas típicas

| Parâmetro | Valor |
|-----------|-------|
| Tensão de alimentação (VCC) | 2 V a 6 V (com desempenho especificado em 2 V, 4,5 V e 6 V) |
| Corrente de alimentação estática (ICC) | Muito baixa, normalmente alguns microampères (µA) |
| Níveis de tensão de entrada (VIL máx.) | Normalmente 0,5 V a 1,8 V (varia com VCC) |
| Níveis de tensão de entrada (VIH mín.) | Normalmente 1,5 V a 4,2 V (varia com VCC) |
| Níveis de tensão de saída (VOL máx.) | Muito próximo de 0 V com baixa corrente de saída |
| Níveis de tensão de saída (VOH mín.) | Muito próximo de VCC com baixa corrente de saída |
| Corrente de saída (IOH/IOL) | Capacidade moderada de fornecer/drenar corrente (alguns mA) |
| Atraso de propagação (tpd) | Normalmente alguns nanossegundos (ns) |

### 4. Aplicações comuns
Os CIs 74HCxx são usados em uma ampla variedade de aplicações de eletrônica digital, entre elas:
- Lógica de controle e de interface
- Sistemas digitais com microcontroladores
- Automação e robótica
- Instrumentação eletrônica
- Sistemas embarcados
- Projetos eletrônicos de hobby e educacionais
- "Glue logic" (lógica de ligação) para conectar componentes de sistemas digitais

### Resumo
A série 74HCxx é uma família de CIs lógicos CMOS de alta velocidade que oferece baixo consumo, boa velocidade de comutação, ampla faixa de tensão de operação e compatibilidade com muitas funções lógicas TTL.
 Ela é uma solução versátil para diversas aplicações digitais.
 ### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Diodo.](/component/diode)
- [Transformador.](/component/transformer)
- [Ressonador cerâmico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusível.](/component/fuse)
- [Microfone de eletreto.](/component/electret-micro)
- [Cristal de quartzo.](/component/quartz)
- [NE555 (CI temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de áudio).](/component/tda2822)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [LM386 (CI de áudio).](/component/lm386)
