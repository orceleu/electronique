title: Regulador de tensão linear: 78XX, LM317 e LDO
description: Tudo sobre reguladores de tensão lineares. Saiba como mantêm a tensão de saída estável apesar das variações da entrada ou da corrente de carga.
image: /component_all_regulator.png

# Regulador linear  

O regulador linear é um circuito eletrônico que mantém uma tensão de saída constante apesar das variações da tensão de entrada, da corrente de carga ou da temperatura. Seu transistor de passagem trabalha na região linear, como uma resistência variável, daí o termo "linear", e a tensão excedente é dissipada em forma de calor.  

Em resumo, é um componente que recebe uma tensão de entrada variável e produz uma tensão de saída estável e predeterminada.  
![Tipos de reguladores lineares](/componentOpen/types_of_regulators.png)

## **Esquema de um regulador de tensão ajustável com LM317:**  

![Esquema de regulador linear](/componentOpen/schematics_regulator.png)
![Esquema do regulador 7805](/componentOpen/7805_schematic.png)

### **Pontos principais:**  

- **Tensão de saída constante:** é sua função principal. Ela garante que o dispositivo alimentado receba a tensão estável necessária para funcionar corretamente.  
- **Dissipação de calor:** a tensão excedente (a diferença entre a tensão de entrada e a de saída) multiplicada pela corrente de carga é dissipada em forma de calor. Essa é a principal limitação dos reguladores lineares, pois reduz sua eficiência e muitas vezes exige dissipadores de calor.  
- **Simplicidade e baixo ruído:** os reguladores lineares geralmente são simples de usar e produzem uma tensão de saída com pouquíssimo ruído eletrônico.  

### **Exemplos de reguladores lineares comuns:**  

1. **LDO (Low Dropout Regulator, regulador de baixa queda):**  
   - Tipo de regulador linear otimizado para funcionar com uma pequena diferença de tensão entre a entrada e a saída (a "tensão de dropout").  
   - Mais eficiente que os reguladores lineares comuns quando a tensão de entrada é apenas um pouco maior que a tensão de saída desejada.  
   - Muito usado em aplicações alimentadas por bateria.  

2. **LM317:**  
   - Regulador de tensão linear ajustável.  
   - Sua tensão de saída pode ser definida com dois resistores externos.  
   - Capaz de fornecer uma ampla faixa de tensões de saída e uma corrente de saída razoável.  

3. **Série 78xx:**  
   - Reguladores de tensão lineares fixos positivos.  
   - O "xx" indica a tensão de saída fixa (por exemplo, o 7805 fornece +5 V, o 7812 fornece +12 V).  
   - Simples de usar e fáceis de encontrar para obter tensões positivas reguladas.  
   - A **série 79xx**, complementar, fornece tensões negativas reguladas (por exemplo, o 7905 para -5 V).  

---
### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Diodo.](/component/diode)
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
