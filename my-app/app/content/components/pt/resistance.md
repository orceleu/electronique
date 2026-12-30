title: O que é resistência elétrica? Resistores | CircuitSkill
description: Aprenda o conceito de resistência elétrica, como ela limita a passagem da corrente e como se aplica à lei de Ohm em circuitos eletrônicos.
image: /component_all_resistance.png

# Conceito de resistência
A resistência é a oposição de um circuito à passagem da corrente elétrica. Ela limita a corrente: quanto maior a resistência, mais difícil é para a corrente (medida em ampères, A) circular. Esse princípio é perfeitamente ilustrado pela lei de Ohm (V = R × I). O conceito pode ser entendido assim: quanto maior a resistência (R), maior a tensão (V) necessária para fazer passar uma determinada corrente (I).
  ![Ilustração simples de volt, ampère e ohm](/componentOpen/Cartoon-Volt-Amp-Ohm.jpg)
Em termos simples, o resistor é um componente eletrônico que limita a passagem da corrente elétrica.
No circuito abaixo, observa-se que, quanto maior a resistência, mais difícil é para a corrente passar, o que resulta em menos brilho. Sem o resistor, o LED simplesmente queimaria.

 ![A resistência é a oposição de um circuito à passagem da corrente elétrica.](/componentOpen/yellow-LEDs-with-different-resistor-values.png)

**Observação: os resistores não têm polaridade.**
Existem vários tipos de resistores, que diferem no formato e na função. Observe os diferentes tipos com seus respectivos símbolos:
 ![Vários tipos de resistores](/componentOpen/resistance_type_img.png)
## Resistor fixo.
O resistor fixo é um componente eletrônico passivo cujo valor de resistência elétrica é constante e não pode ser modificado. Ele é projetado para oferecer uma oposição precisa à passagem da corrente elétrica em um circuito, limitando assim o fluxo de elétrons de acordo com a lei de Ohm (V = R × I). Os resistores fixos são muito usados para controlar a corrente, dividir tensões ou proteger outros componentes eletrônicos.
Características principais:
- *1. Valor fixo:* a resistência é determinada na fabricação e não muda.  
- *2. Precisão:* costuma ser marcado com um código de cores ou um valor numérico que indica sua resistência em ohms (Ω).  

- *3. Aplicações:* usado em quase todos os circuitos eletrônicos, de eletrodomésticos a sistemas industriais.  
Os resistores fixos existem em vários tipos, cada um com características específicas adequadas a determinadas aplicações.
**Estes são os principais tipos:**  
- *3, 4, 5, 6 faixas*  
- *Cerâmico*  
- *SMD (dispositivo de montagem em superfície) etc.*  

As séries de resistores E6, E12, E24, E48, E96 e E192 fazem parte das séries de valores padronizados definidas pela norma IEC 60063. Elas correspondem a valores de resistência padronizados, distribuídos de forma logarítmica para cobrir uma faixa de valores com uma determinada precisão. Veja uma explicação detalhada de cada série:  
### Série E6.  
- *Precisão:* ±20%  
- *Número de valores por década:* 6  
- *Valores:* 1,0; 1,5; 2,2; 3,3; 4,7; 6,8  
- *Uso:* aplicações gerais em que não é necessária alta precisão.  

### Série E12.  
- *Precisão:* ±10%  
- *Número de valores por década:* 12  
- *Valores:* 1,0; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2  
- *Uso:* circuitos comuns em que uma precisão moderada é suficiente.  

### Série E24.  
- *Precisão:* ±5%.  
- *Número de valores por década:* 24  
### Série E48.  
- *Precisão:* ±2%.  
### Série E96  
- *Precisão:* ±1%.  
### Série E192  
- *Precisão:* ±0,5%, ±0,25% ou melhor  

 **4. Tabela do código de cores de resistores:**  
*você pode calcular os valores facilmente com nossa calculadora.*

 [Ir para a calculadora de código de cores (encontrar as cores).](/calc/resistance-to-color)

 ou

 [Ir para a calculadora de código de cores (encontrar o valor).](/calc/resistor-code)
  ![Tabela do código de cores de resistores](/Resistor_4_band_Table.png)

 ![Tabela do código de cores de resistores de 4, 5 e 6 faixas](/resistor_4_5_6_bands.png)

### Resistores cerâmicos e de fio:
Os resistores cerâmicos e de fio são capazes de dissipar mais calor. Para ler seu valor, a resistência geralmente vem impressa diretamente neles.



### Resistores SMD:
O resistor SMD (dispositivo de montagem em superfície) é um componente eletrônico projetado para ser montado diretamente na superfície de uma placa de circuito impresso (PCB), sem furos passantes. Os resistores SMD são muito usados na eletrônica moderna pelo tamanho reduzido, pela facilidade de montagem automatizada e pelo desempenho.  



### *Fórmulas para ligações em série e em paralelo:*
- **Ligação em série:**  

  R_total = R_1 + R_2 + R_3 +...
  
- **Ligação em paralelo:**  
  
 1/R_total =1/R_1 + 1/R_2 + 1/R_3 +...





## Resistores variáveis:

Entre eles estão:  

**Potenciômetros:**
O potenciômetro é um componente eletrônico usado para ajustar a resistência elétrica de forma variável. É muito usado para controlar parâmetros como o volume do áudio, o brilho da tela ou a velocidade de um motor.  

**Termistores:**
Os termistores são componentes eletrônicos cuja resistência varia com a temperatura. São usados para medir, controlar ou compensar variações de temperatura em diversos sistemas.  

**Fotorresistores (LDRs):**
Os fotorresistores, também chamados de LDRs (Light Dependent Resistors) ou células fotocondutivas, são componentes eletrônicos cuja resistência varia com a intensidade da luz. São muito usados para detectar luz e costumam ser integrados a sistemas automáticos de controle de iluminação.  


**MOV (varistores de óxido metálico):**
Os MOVs (varistores de óxido metálico) são componentes eletrônicos usados para proteger circuitos contra surtos de tensão transitórios. Eles funcionam como "para-raios" dos equipamentos eletrônicos: absorvem os picos de tensão e evitam danos aos componentes sensíveis. A seguir, uma explicação detalhada de seu funcionamento, características e aplicações.  

*Funcionamento:*
O MOV é um componente não linear cuja resistência varia conforme a tensão aplicada:  
- *Em condições normais:* o MOV tem resistência muito alta e deixa passar apenas uma corrente desprezível.  
- *Durante um surto de tensão:* quando a tensão ultrapassa um certo limiar (chamado tensão de ruptura), a resistência do MOV cai bruscamente, deixando a corrente passar e dissipando a energia do surto.  

Depois que o surto é dissipado, o MOV volta ao estado inicial, desde que o surto não tenha ultrapassado seus limites.

### *Veja outros componentes:*
- [Capacitor.](/component/capacitor)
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
