title: O que é um capacitor? Tipos, funções e símbolos
description: Entenda como os capacitores armazenam energia em um campo elétrico. Conheça os tipos, os materiais dielétricos e os símbolos usados em esquemas.
image: /component_all_capacitor.png

# Capacitor

O capacitor é um componente eletrônico passivo usado para armazenar energia elétrica em um campo elétrico. Ele funciona como um reservatório de eletricidade e é formado por duas placas condutoras (chamadas eletrodos) separadas por um material isolante (chamado dielétrico). Quando uma tensão é aplicada entre as duas placas, cargas elétricas opostas se acumulam em cada uma delas, criando um campo elétrico.  

Existem vários tipos de capacitores, que diferem na composição e no funcionamento. Observe os diferentes tipos com seus respectivos símbolos.  
![Vários tipos de capacitores, com composição e funcionamento diferentes](/componentOpen/types_of_capacitors.png)

**Funcionamento:**  
*Carga:* quando uma tensão é aplicada, elétrons se acumulam em uma placa, que fica com carga negativa, enquanto a outra placa perde elétrons e fica com carga positiva.  
*Descarga:* quando a tensão é retirada, o capacitor pode liberar a energia armazenada.  

## Características principais:
*Capacitância (C):* medida em farads (F), indica a quantidade de carga que o capacitor pode armazenar para uma determinada tensão. A capacitância depende da área das placas, da distância entre elas e da natureza do dielétrico.  
*Tensão nominal:* a tensão máxima que o capacitor suporta sem risco de ruptura (falha do dielétrico).  

**Aplicações:**  
- **Filtragem:** em fontes de alimentação, para suavizar a tensão.  
- **Armazenamento de energia:** em circuitos eletrônicos, para fornecer potência instantânea.  
- **Acoplamento e desacoplamento:** para bloquear a corrente contínua (CC) e deixar passar a corrente alternada (CA).  
- **Temporização:** em circuitos de tempo (como osciladores).  

## Tipos

## Polarizados:

### **Capacitor eletrolítico**
![O capacitor eletrolítico é um tipo de capacitor polarizado que usa um eletrólito](/componentOpen/electrolytic_cap.png)

O capacitor eletrolítico é um tipo de capacitor polarizado que usa um eletrólito (líquido ou sólido) como um de seus eletrodos para obter alta capacitância em um tamanho compacto. É um dos capacitores mais usados em eletrônica, principalmente em circuitos que exigem valores altos de capacitância. Ele oferece alta capacitância (de microfarads (µF) a farads (F)), mas tem tensão nominal limitada.  

*Aplicações:*  
 *Filtragem de fontes de alimentação:* para suavizar a tensão CC após a retificação (por exemplo, C1).
 ![Esquema de filtragem de fonte de alimentação: suavizar a tensão CC após a retificação](/componentOpen/diodebridge.png)
 *Acoplamento CA:* em circuitos de áudio, para bloquear a componente CC e deixar passar os sinais CA.  
 *Armazenamento de energia:* em circuitos que exigem alta capacitância.  

**Atenção:**  
*Inversão de polaridade:* inverter a polaridade pode danificar gravemente o capacitor, causar vazamento do eletrólito ou até uma explosão.  
*Vida útil:* os capacitores eletrolíticos têm vida útil limitada, principalmente quando expostos a altas temperaturas.  

---  

## Não polarizados:  

### **1. Capacitor cerâmico**


  - O dielétrico é feito de cerâmica, um material não condutor.  
  - Geralmente são pequenos e baratos.
  
**Características:**

  - *Não polarizado:* pode ser ligado em qualquer sentido.  
  - *Baixa capacitância:* normalmente na faixa de picofarads (pF) a microfarads (µF).  
  - *Desempenho em alta frequência:* excelente em altas frequências, graças à baixa indutância.  
  - *Estabilidade térmica:* depende do dielétrico: excelente em C0G/NP0, menor em X7R e Y5V.
  
 **Aplicações:**  
  - Desacoplamento em circuitos digitais.  
  - Filtragem em alta frequência.  
  - Circuitos de RF (radiofrequência).  
*Desvantagens:*
  - Baixa capacitância em comparação com os capacitores eletrolíticos.  
  - Sensível à tensão aplicada (em X7R e Y5V, a capacitância cai quando a tensão CC aumenta).  

---  

### **2. Capacitor de filme**

*Descrição:*
   O dielétrico é um filme plástico (poliéster, polipropileno, policarbonato etc.).  
   Os eletrodos costumam ser de metal depositado sobre o filme.  
*Características:*  
  - Não polarizado: pode ser usado em circuitos CA ou CC.  
  - Capacitância moderada: de nanofarads (nF) a microfarads (µF).  
  - Baixas perdas: excelente estabilidade e baixa dissipação de energia.  
  - Longa vida útil: muito confiável e durável.  
 **Aplicações:**  
  - Filtragem de áudio (alta qualidade sonora).  
  - Acoplamento e desacoplamento em circuitos analógicos.  
  - Circuitos de potência (polipropileno para alta tensão).  
 **Desvantagens:**  
  - Mais volumoso que os capacitores cerâmicos para valores de capacitância semelhantes.  
  - Mais caro que os capacitores cerâmicos.  

---  

### **3. Capacitor variável**  
- **Descrição:**  
  - Esses capacitores têm capacitância ajustável, de forma manual ou eletrônica.  
  - Em geral, são formados por placas metálicas móveis (rotor) e placas fixas (estator) separadas por um dielétrico (ar, cerâmica etc.).  
- **Características:**  
  - Capacitância ajustável: varia conforme a posição das placas.  
  - Faixa de capacitância: normalmente de alguns picofarads (pF) a algumas centenas de pF.  
  - Não polarizado: pode ser usado em circuitos CA ou CC.  
- **Aplicações:**  
  - Sintonia de frequência em rádios (antigos rádios de galena ou transistorizados).  
  - Circuitos de sintonia de RF em eletrônica.  
- **Desvantagens:**  
  - Mecanicamente frágil (nos modelos manuais).  
  - Capacitância limitada em comparação com outros tipos.  

---  

### **Leitura do valor**

**Capacitores cerâmicos:**
 ![Leitura do valor de capacitores cerâmicos](/componentOpen/capacitor_decodage.png)
Leitura do valor → use uma **calculadora**.
### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Transistor.](/component/transistor)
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
