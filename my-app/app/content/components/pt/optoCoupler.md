title: O que é um optoacoplador? Guia de isolação óptica
description: Aprenda como os optoacopladores usam a luz para transferir sinais com segurança entre dois circuitos isolados e evitar danos a microcontroladores.
image: /component_all_optocoupler.png

# Optoacoplador

O optoacoplador, também chamado de optoisolador ou acoplador óptico, é um componente eletrônico que permite transferir um sinal elétrico entre dois circuitos totalmente isolados eletricamente, usando a luz como meio de transmissão.  
![Tipos de optoacopladores](/componentOpen/types_of_opto.png)
Ele combina uma fonte de luz (normalmente um LED infravermelho) e um detector de luz (como um fototransistor ou um fotodiodo) em um único encapsulamento.  

## **Como funciona:**  

- **Lado da entrada (circuito de controle):** uma corrente elétrica aplicada ao LED faz com que ele emita luz infravermelha.  
- **Isolação:** não há ligação elétrica direta entre o LED e o detector. A isolação é garantida por uma separação física (geralmente preenchida com um material isolante transparente).  
- **Lado da saída (circuito controlado):** a luz emitida pelo LED chega ao detector de luz. Essa luz ativa o detector, que por sua vez modifica a corrente ou a tensão no circuito de saída.  

### **Principais vantagens dos optoacopladores:**  
A principal vantagem de um optoacoplador é a **isolação galvânica** que ele proporciona. Isso significa que não há caminho condutor direto entre os dois circuitos, o que permite:  

- Proteger circuitos sensíveis contra picos de tensão ou correntes altas vindos do outro circuito (geralmente o de potência).  
- Eliminar laços de terra, que podem causar ruído e interferência.  
- Adaptar níveis de tensão diferentes entre os dois circuitos.  

### **Em resumo:**  
O optoacoplador é uma **"ponte de luz"** que transmite um sinal elétrico por meio da luz, garantindo isolação elétrica completa entre a entrada e a saída.  

## **Aplicações:**  
**Os optoacopladores são muito usados em diversas aplicações, entre elas:**  
- Isolação no controle de potência  
- Interface entre sistemas digitais e analógicos  
- Isolação de sensores  
- Fontes chaveadas  
- Controle de motores

### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Diodo.](/component/diode)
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
