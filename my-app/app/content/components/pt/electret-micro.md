title: O que é um microfone de eletreto? Como funciona
description: Conheça os microfones de eletreto. Veja como sua carga eletrostática permanente os torna perfeitos para celulares e dispositivos portáteis.
image: /component_micro.png

# Microfone de eletreto

O microfone de eletreto é um tipo de microfone condensador (ou capacitivo) que usa um material eletreto com carga eletrostática permanente. Ao contrário dos microfones condensadores tradicionais, que precisam de uma tensão de polarização externa, os microfones de eletreto já trazem essa carga embutida, o que os torna mais simples, menores e, muitas vezes, mais baratos. Eles são extremamente comuns em uma enorme variedade de aplicações, de celulares a sistemas de gravação profissionais.

*Veja uma explicação detalhada dos microfones de eletreto:*

## 1. **Princípio de funcionamento**
O microfone de eletreto funciona com base na variação da capacitância de um capacitor provocada pelas ondas sonoras. Ele tem duas partes principais, que formam um capacitor:

- **Diafragma:** uma membrana fina (normalmente de plástico Mylar ou Teflon) revestida com um material condutor (em geral, uma fina camada de ouro ou alumínio). Esse diafragma é uma das placas do capacitor e vibra em resposta às ondas sonoras que chegam.
- **Placa traseira (backplate):** uma placa metálica fixa que constitui a outra placa do capacitor. Uma dessas duas placas (geralmente a placa traseira ou, às vezes, o diafragma) é feita de material eletreto.

## **O que é um eletreto?**  
Um eletreto é um material dielétrico (isolante elétrico) que passou por uma polarização elétrica permanente. Essa polarização é análoga à magnetização permanente de um ímã. Uma vez carregado, o eletreto conserva uma carga elétrica interna por muito tempo (décadas ou até séculos), sem precisar de uma fonte de energia externa. Entre os materiais eletretos comuns estão certos polímeros, como Teflon FEP, policarbonato e polipropileno, que são carregados pela aplicação de um campo elétrico intenso durante a fabricação ou por bombardeamento de elétrons.

**Como o som é convertido em sinal elétrico:**
1. **Ondas sonoras:** as variações da pressão do ar causadas pelas ondas sonoras fazem vibrar o diafragma do microfone.
2. **Variação da capacitância:** a distância entre o diafragma, que vibra, e a placa traseira fixa (o eletreto) muda com essas vibrações. Como a capacitância de um capacitor é inversamente proporcional à distância entre suas placas (C = εA/d, em que C é a capacitância, ε é a permissividade do material entre as placas, A é a área das placas e d é a distância entre elas), a capacitância do capacitor formado pelo diafragma e pela placa traseira varia com as ondas sonoras.
3. **Variação da carga (ou do potencial):** o eletreto, por ter uma carga elétrica permanente, mantém constante a carga do capacitor. Quando a capacitância muda por causa do movimento do diafragma, a tensão (ou potencial) entre as placas do capacitor precisa variar (Q = CV, em que Q é a carga, C é a capacitância e V é a tensão). Como Q é constante (graças ao eletreto), uma variação de C provoca uma variação de V.
4. **Amplificação por um FET integrado:** a variação de tensão produzida pelo capacitor de eletreto é muito pequena e tem uma impedância de saída muito alta. Para tornar esse sinal utilizável, a maioria dos microfones de eletreto integra um transistor de efeito de campo (FET) diretamente no encapsulamento do microfone. Esse FET atua como conversor de impedância (ou buffer): transforma a alta impedância do capacitor em uma impedância de saída muito mais baixa, o que permite transmitir o sinal por distâncias maiores sem perda significativa. O FET precisa de uma pequena alimentação externa (normalmente entre 1,5 V e 10 V) para funcionar. Essa alimentação costuma ser chamada de "tensão de polarização" (bias), embora não sirva para polarizar o próprio eletreto.
5. **Sinal de saída:** a saída do FET é um sinal de tensão alternada que representa as variações de pressão sonora captadas pelo diafragma.

## 2. **Principais partes de um microfone de eletreto**
- **Cápsula de eletreto:** é o coração do microfone e contém o diafragma, a placa traseira (com o eletreto) e, muitas vezes, o FET de adaptação de impedância. Normalmente é pequena (alguns milímetros de diâmetro).
- **Diafragma:** membrana vibratória revestida com um material condutor.
- **Placa traseira (eletreto):** placa fixa feita de material eletreto ou placa metálica com material eletreto aplicado sobre ela.
- **FET (transistor de efeito de campo):** amplificador de impedância integrado à cápsula ou muito próximo dela. Precisa de uma alimentação externa para funcionar.
- **Invólucro:** protege os componentes internos e fornece uma interface mecânica para a montagem.
- **Conector de saída:** permite ligar o microfone a um pré-amplificador ou a outro dispositivo de gravação. Entre os conectores comuns estão o TRS (jack), o XLR e conectores proprietários de certos aparelhos.

## 3. **Tipos de microfones de eletreto**
Os microfones de eletreto podem ser classificados segundo vários critérios:

### **Tipo de diafragma:**
  - *Microfones de eletreto de filme (foil electret):* o próprio diafragma é um filme fino de eletreto.
  - *Microfones de eletreto traseiro (back electret):* o eletreto é integrado à placa traseira. É o tipo mais comum.
  - *Microfones de eletreto frontal (front electret):* o eletreto é aplicado na face interna da tampa frontal da cápsula, sem placa traseira.

### **Diretividade (diagrama polar):** como todos os microfones, os de eletreto existem com diferentes diretividades, que determinam sua sensibilidade aos sons vindos de diferentes direções:
  - *Omnidirecional:* sensível ao som vindo de todas as direções.
  - *Cardioide:* mais sensível ao som vindo da frente, rejeita o som vindo de trás.
  - *Supercardioide e hipercardioide:* diretividade mais estreita que a cardioide, com alguma sensibilidade atrás.
  - *Bidirecional (figura em 8):* sensível ao som vindo da frente e de trás, rejeita o som vindo dos lados.

### **Tipo de saída:**
  - *Microfones de dois fios:* têm dois fios de conexão: um para o sinal de saída e a alimentação do FET, e outro para o terra.
  - *Microfones de três fios:* têm três fios: um para o sinal de saída, um para a alimentação do FET e um terra separado.

## **Aplicações:**
  - *Microfones de celulares e dispositivos portáteis:* pequenos, leves e de baixo consumo.
  - *Microfones de headsets e fones de ouvido:* muitas vezes miniaturizados e com diretividade cardioide, para isolar a voz do ruído ambiente.
  - *Microfones de lapela:* pequenos microfones omnidirecionais ou cardioides usados em entrevistas e apresentações.
  - *Microfones de gravação (amadores e profissionais):* disponíveis com várias diretividades e qualidades de áudio.
  - *Microfones para sistemas de vigilância e segurança.*

### 4. **Vantagens dos microfones de eletreto**
- **Simplicidade e tamanho compacto:** como não precisam de uma tensão de polarização externa complexa, podem ser muito compactos.
- **Menor custo:** em geral, são mais baratos de fabricar que os microfones condensadores com polarização externa.
- **Baixo consumo de energia:** o amplificador FET integrado consome pouquíssima corrente, o que os torna ideais para dispositivos portáteis alimentados por bateria.
- **Boa sensibilidade e resposta em frequência:** em muitas aplicações, oferecem sensibilidade e resposta em frequência comparáveis às dos microfones condensadores tradicionais.
- **Relativa robustez:** embora sejam sensíveis a choques mecânicos fortes, em geral são mais robustos que alguns outros tipos de microfone.

### 5. **Desvantagens dos microfones de eletreto**
- **Vida útil do eletreto:** embora a carga do eletreto seja projetada para durar muito tempo, ela pode se degradar lentamente, sobretudo em condições extremas de temperatura e umidade, o que pode reduzir a sensibilidade.
- **Qualidade de áudio variável:** a qualidade do áudio pode variar muito conforme o projeto e a qualidade dos componentes. Os modelos mais simples podem ter mais ruído e uma resposta em frequência menos linear que os microfones condensadores de estúdio de alta qualidade.
- **Necessidade de alimentação (para o FET):** embora a cápsula em si não precise de polarização, eles exigem uma pequena alimentação para o FET integrado.
- **Sensibilidade à interferência eletromagnética (EMI):**
o circuito amplificador integrado pode sofrer interferência
 se o microfone não for bem blindado.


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
- [Cristal de quartzo.](/component/quartz)
- [NE555 (CI temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de áudio).](/component/tda2822)
- [LM386 (CI de áudio).](/component/lm386)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
