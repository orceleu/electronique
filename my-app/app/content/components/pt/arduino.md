title: O que é Arduino? Guia de microcontrolador para iniciantes
description: Comece a usar placas Arduino. Veja como é fácil programar eletrônica, escrever código e montar seus primeiros projetos com microcontroladores.
image: /arduino/components/board.png

# O que é Arduino e como começar?

O Arduino é uma placa com microcontrolador que torna muito fácil programar circuitos eletrônicos. É uma ótima porta de entrada para o mundo dos microcontroladores, e eu a recomendo muito, porque você vai direto ao código e faz coisas funcionarem desde o início.

Você pode usá-lo tanto para montar coisas simples, como um LED piscante, quanto para projetos avançados, como um robô conectado à internet. Com o Arduino, é simples criar projetos eletrônicos muito legais sem estudar um monte de teoria. E é divertido!

Ele tem várias entradas e saídas, controladas por comandos simples que você escreve em um programa no computador.

![Imagem da placa Arduino](/arduino/components/board.png)

## Para que serve o Arduino?

O Arduino é uma placa com um microcontrolador que pode ser programado facilmente pela Arduino IDE.

Um microcontrolador é um pequeno chip com vários pinos de entrada e saída. Você pode escrever código, por exemplo, para colocar uma saída em HIGH ou LOW. E, se você ligar um diodo emissor de luz (LED) a essa saída, ele vai acender e apagar conforme a saída estiver em HIGH ou LOW.

Isso é muito legal, porque significa que você pode controlar coisas do mundo real com código!

E você não está limitado a piscar LEDs. Você pode montar seu próprio controle remoto. Ou conectar um radar para detectar sua respiração. Ou praticamente qualquer outra coisa que imaginar.

A diferença entre um Arduino e um microcontrolador sozinho é que a placa Arduino já traz os componentes necessários para você conectá-la direto à porta USB do computador. E ela vem com um software que torna muito fácil criar o código e enviá-lo para a placa.

Por exemplo, você pode montar um osciloscópio com apenas 7 linhas de código.

Ele foi projetado para ser muito fácil de usar, mesmo por quem não é da área técnica. Mas, como permite colocar um protótipo para funcionar com tanta rapidez e facilidade, também é uma ferramenta muito útil para profissionais.

## O básico do Arduino

Para programar seu Arduino, você precisa escrever código C++ na Arduino IDE, depois compilar e enviar esse código para a placa.

A estrutura básica do código que você escreve e envia para o Arduino é esta:

![Estrutura básica de um código Arduino](/arduino/components/codesimple.png)


A função setup() é executada uma única vez, sempre que você liga o Arduino. É nela que você configura tudo o que o programa precisa, como quais pinos serão entradas e quais serão saídas.

A função loop() começa depois que a função setup() termina e se repete sem parar até você desligar a alimentação do Arduino.

![Código Arduino na IDE](/arduino/components/ide.png)

## *Entradas e saídas*

Entradas e saídas são pinos do Arduino que você usa para levar informações até ele (entrada) ou para fazer algo acontecer fora dele (saída).

Por exemplo, se você ligar um LED a uma saída, poderá acendê-lo e apagá-lo usando o comando digitalWrite() no código do programa:

![Código Arduino para inicializar uma saída](/arduino/components/initializeide.png)

![Placa Arduino com um LED ligado a uma saída](/arduino/components/board2.png)

Você também pode conectar outras coisas. Um buzzer para produzir som ou um motor para movimentar algo. Isso significa que o Arduino pode agir no mundo real.

As entradas servem para obter informações sobre o que está acontecendo no mundo real. Por exemplo, você pode verificar se um botão está pressionado com o comando digitalRead(). Ou pode medir a temperatura do ambiente conectando um sensor de temperatura e usando o comando analogRead().

Combinando entradas e saídas com alguns comandos lógicos básicos, você pode fazer as coisas acontecerem automaticamente. Por exemplo, uma barreira a laser que detecta quando alguém passa pela porta e toca um "ding-dong" para avisar o vendedor de que um cliente acabou de entrar.

## Visão geral das placas Arduino

![Tipos comuns de placas Arduino](/arduino/components/component_type_arduino.png)

Existem muitas placas Arduino diferentes. No momento em que este texto foi escrito, havia 52 placas na loja oficial da Arduino. Normalmente, recomendo começar a aprender com a placa UNO ou a Leonardo. As duas são mais ou menos equivalentes, mas a Leonardo tem alguns recursos USB a mais.

Se você tem alguma necessidade especial, como muitas entradas e saídas, WiFi, mais poder de processamento ou uma placa pequena, veja a seguir os principais tipos de placas Arduino:

### **Arduino UNO**

Esta é a placa Arduino "clássica", com a qual a maioria das pessoas começa. O formato é simples de usar, e você pode ligar facilmente jumpers até uma protoboard para conectar componentes.

Ela tem 14 pinos digitais de entrada/saída (dos quais 6 podem ser usados como saídas PWM), 6 entradas analógicas, uma conexão USB e um conector de alimentação.

Ela é baseada no microcontrolador ATmega328P, que não tem comunicação USB integrada. Por isso, usa um segundo processador para a comunicação USB-serial, que liga o microcontrolador à porta USB do computador.


![Placa Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

O Arduino Leonardo se parece com o UNO e é semelhante a ele em muitos aspectos. Mas, por ser baseado no ATmega32u4, tem a vantagem da comunicação USB integrada. Com isso, ele pode emular periféricos de computador, como mouses e teclados, o que o torna especialmente útil em projetos que interagem diretamente com um computador.

### **Arduino Micro**

A placa Micro é basicamente uma versão menor da Leonardo. Se você precisa de uma placa com recursos USB que não ocupe muito espaço, esta é a ideal. Seu tamanho reduzido a torna perfeita para projetos compactos.

### **Arduino Nano**

*A placa Nano é basicamente uma versão menor da UNO.*

Assim como a Micro, ela foi projetada para encaixar em uma protoboard e tem duas fileiras de pinos com o mesmo espaçamento dos furos da protoboard. Isso facilita a montagem de protótipos sem precisar soldar nem ligar fios à placa.

### **Arduino Mega**

Se você quer mais pinos de entrada e saída, escolha um Arduino Mega. Ele é baseado no microcontrolador ATmega2560 e foi projetado para projetos que exigem mais linhas de E/S, mais memória para o sketch e mais RAM.

Ele tem 54 pinos digitais de entrada/saída (dos quais 15 podem ser usados como saídas PWM), 16 entradas analógicas, 4 UARTs (portas seriais de hardware), uma conexão USB e um conector de alimentação.

O Mega é ótimo para projetos complexos que exigem vários sensores, grandes quantidades de dados ou ambos. Por exemplo, robótica, grandes instalações com LEDs ou registro detalhado de dados.

### **Arduino Due**

O Arduino Due é baseado em um processador ARM de 32 bits. Ele tem a mesma quantidade de pinos digitais de entrada/saída que o Arduino Mega, mas é muito mais potente.

Ele tem 54 pinos digitais de entrada/saída (dos quais 12 podem ser usados como saídas PWM), 12 entradas analógicas, 4 UARTs (portas seriais de hardware), clock de 84 MHz, uma conexão compatível com USB OTG, 2 DACs (conversores digital-analógico), 2 TWI, um conector de alimentação, um conector SPI e um conector JTAG.

O Due é perfeito para aplicações mais exigentes, que pedem processamento em alta velocidade, cálculos complexos ou medições analógicas de alta precisão.

### **Arduino Giga**

O Arduino GIGA R1 WiFi é uma placa nova, com mais ou menos o mesmo tamanho da Mega e da Due, mas com alguns recursos especiais a mais.

Ela tem Wi-Fi e Bluetooth, então você pode conectá-la facilmente a outros dispositivos ou à internet.

E ela tem dois microcontroladores em vez de um. Um funciona a 480 MHz e o outro a 240 MHz, e eles podem se comunicar entre si. Isso significa que você pode usar duas linguagens de programação, Arduino e MicroPython, ao mesmo tempo.

Ela também tem alguns tipos extras de conectores para facilitar a montagem do seu projeto: um conector USB-A, um conector jack de 3,5 mm (como o de fones de ouvido), um conector USB-C, um conector JTAG e um conector para câmera.


### **Arduino MKR**

A família MKR é um conjunto de placas e outros módulos que podem ser combinados para criar projetos legais sem fiação extra. Cada placa vem com um módulo de rádio (exceto a MKR Zero) que permite a conexão por Wi-Fi, Bluetooth, LoRa, Sigfox ou NB-IoT.

### **Arduino Portenta**

O Arduino Portenta é uma placa projetada para tarefas pesadas.

Ela é perfeita para aplicações industriais, computação complexa e controle de robôs. A placa principal, a Portenta H7, tem um processador de dois núcleos que lida muito bem com tarefas exigentes.

Ela tem Wi-Fi e Bluetooth, e algumas versões podem até se conectar a redes móveis.

### Mais tutoriais de Arduino

- [Noções básicas de programação Arduino](/component/arduino)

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
