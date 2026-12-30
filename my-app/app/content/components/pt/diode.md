title: O que é um diodo? Função, tipos e polaridade
description: Guia completo sobre diodos. Aprenda como este componente essencial funciona como uma válvula e deixa a corrente elétrica passar em um só sentido.
image: /component_all_diode.png

# Diodo

O diodo é um componente eletrônico que permite a passagem da corrente
 em um único sentido. Ele funciona como uma válvula:
 deixa a eletricidade passar em um sentido e a bloqueia
 no outro. Tem dois terminais: o **anodo** (lado positivo)
  e o **catodo** (lado negativo).

![O diodo é um componente eletrônico que permite a passagem da corrente em um único sentido.](/componentOpen/diode_junctionpn.png)

Existem, porém, vários tipos de diodos. Observe os diferentes tipos com seus respectivos símbolos:  

![Vários tipos de diodos com seus respectivos símbolos](/componentOpen/types_of_diodes.png)

## *Tipos de diodos:*

### **1)- Diodo comum (de silício).**  
   - Usado para **retificar a corrente** (por exemplo, em fontes de alimentação).
   ![Ponte de diodos para converter CA em CC](/componentOpen/diodebridge.png)

   - Exemplo: **ponte de diodos** (converte CA em CC).  

 ### **2)- Diodo Zener.**  
   - Permite a passagem da corrente no sentido inverso quando uma certa tensão é ultrapassada → usado para **regulação de tensão**.  
    **Exemplo:** *circuito regulador de tensão simples com Zener*.  
  ![Circuito regulador de tensão simples com Zener](/componentOpen/zener_reg_schema.png)
 ### **3)- LED (diodo emissor de luz).**  
   - Emite luz quando é percorrido por uma corrente.  

 ### **4)- Diodo Schottky.**  
   - Queda de tensão direta muito baixa (~0,15 V a 0,4 V).  
   - Comutação extremamente rápida → ideal para circuitos de alta velocidade.  

 ### **5)- Varicap (diodo varactor).**  
   - Diodo cuja capacitância muda conforme a tensão reversa aplicada.  
   - **Funcionamento:**  
     - Comporta-se como um **capacitor variável**.  
     - A tensão reversa ajusta a largura da região de depleção, o que altera a capacitância.  
    *Principais usos:*  
     - Circuitos de sintonia em rádios e TVs.  
     - Osciladores controlados por tensão (VCOs).  
     - Substituiu em grande parte os capacitores variáveis mecânicos.  

 ### **6)- Fotodiodo.**  
   - Componente semicondutor que converte **luz em corrente elétrica**.  

 ### **7)- Diodo túnel (diodo Esaki)**  
   - Dispositivo semicondutor único que usa o **tunelamento quântico** para apresentar **resistência negativa**.  
    *Características principais:*

     - **Resistência negativa** → útil em osciladores e amplificadores.  
     - **Comutação extremamente rápida** → adequado para aplicações de alta frequência.  
     - **Baixo consumo de energia**.
  
  ### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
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
