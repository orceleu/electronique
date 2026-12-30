title: O que é um cristal de quartzo? Osciladores de precisão
description: Descubra como os cristais de quartzo usam a piezoeletricidade para gerar sinais de clock precisos e estáveis em microcontroladores e relógios.
image: /component_all_quartz.png

# Cristal de quartzo

O quartzo (ou cristal de quartzo) é um componente eletrônico passivo essencial, usado principalmente para gerar sinais de clock precisos e estáveis em uma grande variedade de dispositivos eletrônicos. Ele explora a piezoeletricidade, propriedade física dos cristais de quartzo naturais ou sintéticos.

### 1. O que é o quartzo (material)?
- **Composição química:** o quartzo é uma forma cristalina do dióxido de silício (SiO₂), composto químico formado por um átomo de silício e dois átomos de oxigênio. É um dos minerais mais abundantes da Terra.
- **Estrutura cristalina:** o quartzo tem uma estrutura cristalina trigonal (da família hexagonal), responsável por suas propriedades piezoelétricas.
- **Piezoeletricidade:** a propriedade mais importante do quartzo para as aplicações eletrônicas é a piezoeletricidade. Descoberta pelos irmãos Curie em 1880, é a capacidade de certos materiais de gerar uma tensão elétrica em resposta a um esforço mecânico (efeito piezoelétrico direto) e, inversamente, de se deformar mecanicamente em resposta a uma tensão elétrica aplicada (efeito piezoelétrico inverso).

### 2. Funcionamento de um ressonador de quartzo (cristal oscilador)
Em eletrônica, "quartzo" normalmente se refere a um ressonador de quartzo, ou cristal oscilador. Ele consiste em uma lâmina fina de cristal de quartzo, cortada e polida com precisão, com dimensões e orientação específicas em relação aos seus eixos cristalográficos. Eletrodos metálicos (geralmente de ouro ou prata) são depositados nas faces opostas dessa lâmina.

## O funcionamento combina ressonância mecânica e piezoeletricidade:
1. **Aplicação de uma tensão alternada:** quando uma tensão alternada é aplicada aos eletrodos do quartzo, o cristal se deforma mecanicamente devido ao efeito piezoelétrico inverso.
2. **Ressonância mecânica:** a lâmina de quartzo tem frequências naturais de vibração mecânica que dependem de suas dimensões, de sua forma e da maneira como foi cortada (o "corte" do cristal). Se a frequência da tensão aplicada coincidir com uma dessas frequências de ressonância mecânica, o cristal vibra com amplitude máxima.
3. **Geração de uma tensão alternada:** a vibração mecânica do cristal, por sua vez, gera uma tensão alternada entre os eletrodos devido ao efeito piezoelétrico direto. Essa tensão tem a mesma frequência da vibração mecânica.
4. **Ressonância elétrica:** na frequência de ressonância mecânica, o quartzo apresenta uma impedância elétrica muito baixa (na ressonância série) ou muito alta (na ressonância paralela) e se comporta como um circuito RLC (resistência-indutância-capacitância) com um fator de qualidade (Q) muito alto. Esse fator Q alto significa que a ressonância é muito aguda e a largura de banda é muito estreita, o que permite gerar frequências muito estáveis e precisas.

### 3. Principais características de um ressonador de quartzo
- **Frequência de ressonância (f₀):** a frequência na qual o cristal vibra com mais facilidade, determinada por suas dimensões e seu corte. As frequências comuns vão de alguns quilohertz (kHz) a várias centenas de megahertz (MHz).
- **Tolerância de frequência:** o quanto a frequência de ressonância do cristal se aproxima do valor nominal, normalmente expressa em partes por milhão (ppm) ou em porcentagem (%). As tolerâncias típicas vão de ±10 ppm a ±100 ppm.
- **Estabilidade térmica:** a variação da frequência de ressonância com as mudanças de temperatura, expressa em ppm/°C. Diferentes cortes do quartzo (corte AT, corte BT etc.) oferecem estabilidades térmicas diferentes. O corte AT é o mais usado, por sua boa estabilidade em torno da temperatura ambiente.
- **Fator de qualidade (Q):** uma medida de quão aguda é a ressonância. Os cristais de quartzo têm fatores Q extremamente altos (de 10.000 a várias centenas de milhares), o que lhes dá excelente estabilidade de frequência.
- **Resistência série equivalente (ESR):** a resistência interna efetiva do cristal em sua frequência de ressonância. Uma ESR baixa é desejável, pois minimiza as perdas de energia no circuito oscilador.
- **Capacitância de carga (CL):** a capacitância externa especificada pelo fabricante do cristal, para a qual a frequência de ressonância é garantida. O circuito oscilador deve apresentar essa capacitância ao cristal para obter a frequência nominal.
- **Modo de operação (série ou paralelo):** um cristal pode ser usado no modo de ressonância série (em que a impedância é mínima e a frequência é ligeiramente menor) ou no modo de ressonância paralela (em que a impedância é máxima e a frequência é ligeiramente maior). O circuito oscilador é projetado para operar com o cristal em um desses modos, e o datasheet do cristal especifica o modo e a capacitância de carga correspondente.
- **Envelhecimento:** uma lenta variação da frequência de ressonância ao longo do tempo, normalmente expressa em ppm por ano.

### 4. Aplicações do quartzo
Os ressonadores de quartzo estão em toda parte na eletrônica, graças à alta precisão e estabilidade de sua frequência. Suas aplicações incluem:
- **Osciladores de clock:** usados como fontes precisas de sinal de clock em microcontroladores, microprocessadores, computadores, relógios de pulso e de parede e outros circuitos digitais. O clock controla o ritmo de todas as operações do circuito.
- **Referências de frequência:** fornecem referências de frequência estáveis para transmissores e receptores de rádio, sistemas de comunicação, instrumentos de medição e equipamentos de telecomunicações.
- **Filtros a quartzo:** usados em circuitos de processamento de sinais para criar filtros muito seletivos, com largura de banda estreita, principalmente em aplicações de radiofrequência (RF).
- **Sensores:** a piezoeletricidade do quartzo também é explorada em certos tipos de sensores para medir pressão, força, aceleração e outras grandezas físicas. Por exemplo, os sensores de pressão a quartzo usam a variação da frequência de ressonância do cristal sob esforço mecânico.
- **Temporizadores e cronômetros:** a estabilidade de frequência do quartzo permite criar temporizadores e cronômetros muito precisos.

### 5. Vantagens dos ressonadores de quartzo
- **Alta precisão e estabilidade de frequência:** o fator Q alto garante excelente estabilidade em comparação com circuitos LC ou RC.
- **Baixa sensibilidade a variações de tensão e temperatura (em certos cortes):** embora a temperatura afete ligeiramente a frequência, alguns cortes de quartzo são projetados para minimizar esse efeito dentro de uma determinada faixa de temperatura.
- **Custo relativamente baixo:** em muitas aplicações comuns, os cristais de quartzo são econômicos.
- **Tamanho reduzido:** disponíveis em encapsulamentos compactos, adequados às PCBs modernas.
- **Confiabilidade e longevidade:** têm vida útil longa quando usados dentro das especificações.

### 6. Desvantagens dos ressonadores de quartzo
- **Sensibilidade a choques mecânicos e vibrações:** choques fortes podem danificar o cristal ou alterar sua frequência de ressonância.
- **Faixa de frequência limitada:** fabricar cristais para frequências muito baixas ou muito altas pode ser mais complexo e caro.
- **Necessidade de um circuito oscilador ativo:** um cristal de quartzo sozinho não gera oscilação.
 Ele precisa ser integrado a um circuito oscilador ativo
  (normalmente com um inversor CMOS ou um transistor) para produzir um sinal de clock.
  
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
- [NE555 (CI temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de áudio).](/component/tda2822)
- [LM386 (CI de áudio).](/component/lm386)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
