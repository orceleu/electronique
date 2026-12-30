title: O que é um tiristor (SCR)? Como funciona e circuito
description: Aprenda como um tiristor funciona como chave controlada eletronicamente: disparo pelo gate, corrente do anodo para o catodo e aplicações do SCR.
image: /component_thyristor.png

# Tiristor  
![Imagem de um tiristor](/component_thyristor.png)
Uma chave elétrica especial que precisa de um pequeno "empurrão" (uma corrente breve) para ligar e deixar passar uma corrente grande. Uma vez ligada, ela continua conduzindo mesmo que o "empurrão" inicial desapareça, e só desliga quando a corrente que a atravessa é interrompida (forçada a zero).  

## **Definição:**  
O tiristor é um componente semicondutor unidirecional de três terminais (anodo, catodo, gate) que funciona como uma chave controlada eletronicamente, disparada por uma corrente breve aplicada ao gate. Depois de disparado por essa corrente, ele conduz uma corrente grande do anodo para o catodo e continua conduzindo mesmo depois que a corrente de gate é retirada, até que a corrente principal seja interrompida ou invertida.  

### **Vamos ver em mais detalhes:**  

### **Estrutura:**  
Ele é formado por quatro camadas de materiais semicondutores com dopagem alternada tipo P e tipo N (PNPN), que formam três junções.  

 ### **Terminais:**  
*Ele tem três terminais principais:*  
- **Anodo (A):** a entrada positiva da corrente.  
- **Catodo (K):** a saída negativa da corrente.  
- **Gate (G):** o eletrodo de controle que inicia a condução.  

 ## **Funcionamento:**  
- **Estado de bloqueio (OFF):** enquanto nenhuma corrente é aplicada ao gate (ou se a tensão anodo-catodo for muito baixa), o tiristor não conduz corrente. Ele se comporta como uma chave aberta.  
- **Disparo (entrada em condução):** ao aplicar uma breve corrente positiva ao gate em relação ao catodo, o tiristor é "disparado". As junções internas se polarizam de modo a deixar passar uma corrente grande do anodo para o catodo.  
- **Estado de condução (ON):** depois de disparado, o tiristor continua conduzindo mesmo que a corrente de gate seja retirada. Ele se comporta como uma chave fechada. A corrente continua passando enquanto houver uma tensão positiva entre o anodo e o catodo e a corrente não for interrompida.  
- **Desligamento (extinção):** para desligar o tiristor e levá-lo de volta ao estado de bloqueio, é preciso reduzir a corrente anodo-catodo abaixo de um certo valor (chamado corrente de manutenção) ou inverter a tensão anodo-catodo.  

### **Pontos principais para lembrar:**  
- **Unidirecional:** a corrente só pode passar em um sentido, do anodo para o catodo.  
- **Controlado por corrente:** o disparo é iniciado por uma corrente de gate.  
- **Autossustentado:** uma vez ligado, permanece ligado enquanto a corrente principal não for interrompida.  

**Em resumo,** imagine um portão que fica fechado até receber um pequeno impulso para abrir. Uma vez aberto, ele permanece aberto mesmo que o impulso desapareça, e só fecha se o fluxo de pessoas que passa por ele parar completamente.  

*Os tiristores são muito usados em aplicações de controle de potência, como:*  
- Dimmers de iluminação  
- Controles de motores  
- Fontes de alimentação  
- Sistemas de retificação de CA  

---
### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Diodo.](/component/diode)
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
