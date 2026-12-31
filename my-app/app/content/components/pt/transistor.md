title: O que é um transistor e como funciona? BJT e FET
description: Descubra os fundamentos dos transistores: BJT, FET, junções NPN e PNP, e como eles amplificam ou comutam sinais elétricos.
image: /component_all_transistor.png

# Transistor  

O transistor é um componente eletrônico fundamental, com papel essencial na amplificação e na comutação de sinais elétricos. É muito usado em inúmeros dispositivos eletrônicos, como computadores, televisores, celulares, rádios etc. (um processador pode conter bilhões deles, em dimensões nanométricas). O transistor bipolar é composto por três camadas de materiais semicondutores: tipo N (negativo), tipo P (positivo) e novamente tipo N (negativo), ou o inverso, formando assim duas junções PN. Os transistores podem ser divididos em dois tipos principais: o **transistor de junção bipolar (BJT)** e o **transistor de efeito de campo (FET)**.  

Veja abaixo as imagens e os símbolos correspondentes:  

---
   ![Tipos de transistores e seus símbolos](/componentOpen/transistors_types.png)

## **Bipolar (BJT - transistor de junção bipolar)**  
O transistor bipolar é um componente eletrônico de três terminais (emissor, base, coletor), formado por três camadas semicondutoras dopadas (NPN ou PNP). Ele funciona como chave ou amplificador de corrente: uma pequena corrente aplicada à **base** controla uma corrente maior entre o **emissor** e o **coletor**. Há dois tipos principais, **NPN** e **PNP**, que diferem na polaridade das tensões e no sentido da corrente.  

### **O conceito de ganho**  
Refere-se à capacidade do transistor de amplificar um sinal elétrico, seja em corrente, tensão ou potência. É um parâmetro fundamental, que quantifica a eficiência do transistor em aumentar a amplitude (altura/tensão) de um sinal.  

Há principalmente dois tipos de ganho em um transistor bipolar, muito usados na **configuração emissor comum**, a montagem mais típica para amplificação:  

1. **Ganho de corrente (β ou hFE)**  
   - É a relação entre a **corrente de coletor (Ic)**, a corrente de saída, e a **corrente de base (Ib)**, a corrente de entrada.  
   - Indica quantas vezes o transistor amplifica a corrente injetada na base para produzir uma corrente maior no coletor.  
   - Um valor típico de β fica entre **50 e 300** nos transistores de pequenos sinais, mas pode ser diferente em transistores de potência ou em configurações específicas, como os pares Darlington.  
   - **Fórmula:** β = Ic / Ib  

2. **Ganho de tensão (Av)**  
   - Em um circuito amplificador com transistor bipolar, o ganho de tensão é a relação entre a **tensão de saída (no coletor)** e a **tensão de entrada (na base)**.  
   - O valor desse ganho depende da configuração do circuito (resistores usados etc.) e das características do transistor.  

Em resumo, o **ganho** de um transistor bipolar é um fator que indica quantas vezes o sinal de entrada é multiplicado para obter o sinal de saída. Um ganho alto significa maior amplificação. Esse parâmetro é fundamental para determinar o desempenho de um circuito amplificador com transistor bipolar. É importante observar que o ganho de um transistor não é constante e pode variar conforme a corrente de coletor, a tensão coletor-emissor, a temperatura e a frequência do sinal.  

---  
![Comparação entre transistores FET e BJT](/componentOpen/fet_vs_bjt.png)

## **Efeito de campo (FET - transistor de efeito de campo)**  
O transistor de efeito de campo é um componente eletrônico de três terminais (**source, drain, gate**: fonte, dreno, porta) em que a corrente entre o source e o drain é controlada por um **campo elétrico** aplicado ao gate. Ao contrário dos transistores bipolares, que são controlados por corrente, os FETs são **controlados por tensão**, o que lhes dá uma impedância de entrada muito alta. Há dois tipos principais: o **JFET (FET de junção)** e o **MOSFET (FET metal-óxido-semicondutor)**, cada um com subcategorias (canal N ou canal P, modo enriquecimento ou depleção nos MOSFETs). Em resumo, é uma chave ou um amplificador controlado por tensão.  

### **1. JFET (transistor de efeito de campo de junção)**  
O JFET é um tipo de transistor de efeito de campo em que a condução entre o source e o drain é controlada por uma tensão aplicada ao gate.  

**Pontos principais:**  
- **Funcionamento por campo elétrico:** ao contrário dos transistores bipolares, controlados por corrente, o JFET usa um campo elétrico para modular a largura de um canal condutor entre o source e o drain.  
- **Junção PN:** o gate é formado por uma junção PN com o canal condutor. Aplicar uma tensão reversa a essa junção cria uma região de depleção que estreita o canal e reduz a corrente entre o source e o drain.  
- **Controle por tensão:** uma pequena variação da tensão de gate pode causar uma grande variação da corrente drain-source.  
- **Alta impedância de entrada:** graças à junção PN polarizada reversamente, o JFET apresenta uma impedância de entrada muito alta no gate, ou seja, consome pouquíssima corrente do circuito de controle.  
- **Dois tipos:** JFETs de canal N e de canal P, conforme o tipo de semicondutor usado no canal condutor.  
- **Aplicações:** usado em amplificadores, chaves e circuitos de alta impedância de entrada.  

### **2. MOSFET (FET metal-óxido-semicondutor)**  
O MOSFET é outro tipo de transistor de efeito de campo, mas difere do JFET na forma como o gate controla a corrente.  

**Pontos principais:**  
- **Gate isolado:** a característica que define o MOSFET é que seu gate é isolado do canal condutor por uma fina camada de óxido (normalmente dióxido de silício, SiO₂). É essa estrutura que lhe dá o nome "metal-óxido-semicondutor".  
- **Controle por campo elétrico (sem corrente de gate):** aplicar uma tensão ao gate cria um campo elétrico através do óxido. Esse campo atrai (ou repele) portadores de carga (elétrons ou lacunas) no canal abaixo dele, modulando sua condutividade e, portanto, a corrente entre o source e o drain. Graças à isolação do gate, a corrente de gate é praticamente nula.  
- **Dois modos de operação:**  
  - **Modo enriquecimento (enhancement):** não existe canal com tensão de gate nula. Aplicar uma tensão de gate adequada cria um canal condutor. É o tipo mais usado como chave.  
  - **Modo depleção (depletion):** já existe um canal com tensão de gate nula. Aplicar uma tensão de gate adequada (de polaridade oposta) reduz a condutividade do canal ao repelir os portadores de carga.  
- **Dois tipos de canal:** assim como os JFETs, os MOSFETs existem em versões de **canal N (NMOS)** e **canal P (PMOS)**, conforme os portadores de carga majoritários no canal.  
- **Impedância de entrada extremamente alta:** a isolação do gate por óxido dá aos MOSFETs uma impedância de entrada ainda maior que a dos JFETs, normalmente na faixa de vários gigaohms.  
- **Aplicações:** os MOSFETs estão em toda parte na eletrônica digital (microprocessadores, memórias), em fontes de alimentação, amplificação e comutação de potência.  

### **FET de potência para RF (LDMOS - MOSFET de difusão lateral)**  
O LDMOS é um **MOSFET de RF de alta potência** especializado, com uma **estrutura lateral** que suporta melhor a tensão.  

**Pontos principais:**  
- **Estrutura lateral:** ao contrário dos MOSFETs de potência convencionais, de estrutura vertical, os transistores LDMOS têm um projeto planar (lateral). Essa configuração otimiza a distribuição do campo elétrico e melhora a tolerância à tensão.  
- **Dupla difusão:** o canal é formado em duas etapas de difusão de impurezas, o que permite controlar com precisão seu comprimento e sua dopagem, otimizando o desempenho em RF e a tensão de ruptura.  
- **Principais aplicações:** amplificadores de potência de RF para estações rádio-base de telefonia celular, radar, transmissão de rádio e TV, aquecimento industrial por RF/micro-ondas e algumas aplicações de áudio de alta potência.  

## **Híbrido (IGBT - transistor bipolar de gate isolado)**  
O IGBT é um transistor híbrido que combina um **MOSFET (entrada)** e um **transistor bipolar (saída)**. Ele é controlado pela tensão gate-emissor (como um MOSFET), mas tem as características de condução (entre coletor e emissor) de um transistor bipolar.  

**Vantagens:**  
- Baixa potência de acionamento do gate (como em um MOSFET).  
- Perdas de condução menores (para um mesmo tamanho de chip) que as dos MOSFETs de alta tensão.  
- Suporta tensões muito mais altas que os MOSFETs.  

**Aplicações:**  
- Eletrônica de potência (inversores, acionamento de motores, veículos elétricos).  

---  

### **Tabela-resumo**  

| **Tipo**       | **Método de controle** | **Características principais**   | **Aplicações**                       |  
|----------------|-------------------|--------------------------------------|--------------------------------------|  
| **BJT (NPN/PNP)** | Corrente (base) | Alto ganho de corrente, comutação rápida | Amplificadores, circuitos analógicos |  
| **JFET**       | Tensão (gate)     | Alta impedância de entrada, projeto simples | Amplificadores de baixo ruído, chaves analógicas |  
| **MOSFET**     | Tensão (gate)     | Impedância de entrada altíssima, escalável | Lógica digital, eletrônica de potência |  
| **LDMOS**      | Tensão (gate)     | Otimizado para RF/alta potência      | Estações rádio-base, radar           |  
| **IGBT**       | Tensão (gate)     | Alta eficiência em potência          | Acionamento de motores, inversores, veículos elétricos |  

### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Diodo.](/component/diode)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Sensor de efeito Hall.](/component/hallSensor)
- [DIAC/TRIAC.](/component/diac)
- [Transformador.](/component/transformer)
- [Ressonador cerâmico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusível.](/component/fuse)
- [Microfone de eletreto.](/component/electret-micro)
- [Cristal de quartzo.](/component/quartz)
- [NE555 (CI temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de áudio).](/component/tda2822)
- [LM386 (CI de áudio).](/component/lm386)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
