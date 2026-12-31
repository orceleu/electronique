title: ¿Qué es Arduino? Guía para principiantes y tipos de placas
description: Empieza con las placas Arduino: programa electrónica fácilmente, escribe código y crea tus primeros proyectos con microcontroladores.
image: /arduino/components/board.png

# ¿Qué es Arduino y cómo empezar?

Arduino es una placa con microcontrolador que hace muy fácil programar electrónica. Es una forma sencilla de iniciarse en los microcontroladores y te la recomiendo mucho, porque pasas directamente al código y obtienes resultados desde el principio.

Puedes usarla tanto para cosas simples, como un LED que parpadea, como para proyectos avanzados, como un robot conectado a internet. Con Arduino es fácil crear proyectos electrónicos geniales sin aprender un montón de teoría. ¡Y es divertido!

La placa tiene varias entradas y salidas que se controlan con instrucciones sencillas que escribes en un programa en tu computadora.

![Placa Arduino](/arduino/components/board.png)

## ¿Para qué sirve Arduino?

Arduino es una placa con un microcontrolador que se programa fácilmente desde el IDE de Arduino.

Un microcontrolador es un pequeño chip con varios pines de entrada y salida. Puedes escribir código, por ejemplo, para poner una salida en HIGH (alto) o LOW (bajo). Si conectas un LED (diodo emisor de luz) a esa salida, se encenderá o se apagará según la salida esté en HIGH o en LOW.

Esto es genial, porque significa que puedes controlar cosas del mundo real con código.

Y no te limitas a hacer parpadear un LED. Puedes construir tu propio control remoto, conectar un radar para detectar tu respiración o hacer casi cualquier cosa que se te ocurra.

La diferencia entre un Arduino y un microcontrolador solo es que la placa Arduino incluye componentes adicionales que permiten conectarla directamente al puerto USB de tu computadora. Además, viene con un software que hace muy fácil crear el código y cargarlo.

Por ejemplo, puedes construir un osciloscopio con solo 7 líneas de código.

Está diseñado para ser muy fácil de usar, incluso para personas sin formación técnica. Pero como permite tener un prototipo funcionando de forma rápida y sencilla, también es una herramienta muy útil para los profesionales.

## Conceptos básicos de Arduino

Para programar tu Arduino, tienes que escribir código C++ en el IDE de Arduino, compilarlo y cargarlo en la placa.

La estructura básica del código que escribes y cargas en tu Arduino es esta:

![Estructura básica de un código Arduino](/arduino/components/codesimple.png)

La función setup() se ejecuta una sola vez, cada vez que enciendes tu Arduino. Aquí preparas todo lo que necesita tu programa, por ejemplo, qué pines serán entradas y cuáles salidas.

La función loop() empieza cuando termina la función setup() y se repite una y otra vez hasta que desconectas la alimentación de tu Arduino.

![Código Arduino en el IDE](/arduino/components/ide.png)

## *Entradas y salidas*

Las entradas y salidas son pines del Arduino que sirven para llevar información hacia el Arduino (entrada) o para hacer que ocurran cosas fuera de él (salida).

Por ejemplo, si conectas un LED a una salida, puedes encenderlo y apagarlo con el comando digitalWrite() en tu programa:

![Código Arduino que configura y controla una salida](/arduino/components/initializeide.png)

![LED conectado a una placa Arduino](/arduino/components/board2.png)

También puedes conectar otras cosas: un zumbador para producir sonido o un motor para mover algo. Así, el Arduino puede «hacer cosas» en el mundo real.

Las entradas se usan para obtener información sobre lo que ocurre en el mundo real. Por ejemplo, puedes comprobar si un botón está pulsado con el comando digitalRead(). O puedes medir la temperatura de la habitación conectando un sensor de temperatura y usando el comando analogRead().

Si combinas entradas y salidas con algunas instrucciones lógicas básicas, puedes hacer que las cosas ocurran automáticamente. Por ejemplo, un rayo láser detecta si alguien cruza una puerta y hace sonar un «ding-dong» para avisar al vendedor de que acaba de entrar un cliente.

## Resumen de las placas Arduino

![Tipos comunes de placas Arduino](/arduino/components/component_type_arduino.png)

Hay muchas placas Arduino. Al momento de escribir esto, la tienda oficial de Arduino ofrece 52 placas distintas. Para empezar a aprender, suelo recomendar la UNO o la Leonardo. Son más o menos equivalentes, pero la Leonardo tiene algunas funciones USB adicionales.

Si tienes necesidades especiales, como muchas entradas/salidas, Wi-Fi, más potencia de procesamiento o una placa pequeña, aquí tienes un resumen de los principales tipos de placas Arduino:

### **Arduino UNO**

Es la placa Arduino «clásica», con la que empieza la mayoría de la gente. Su formato es cómodo y puedes conectarla fácilmente con cables puente a una protoboard para conectar componentes.

Tiene 14 pines digitales de entrada/salida (6 de ellos utilizables como salidas PWM), 6 entradas analógicas, una conexión USB y un conector de alimentación.

Está basada en el microcontrolador ATmega328P, que no tiene comunicación USB integrada. Por eso usa un segundo procesador para la conversión de USB a serie, que conecta el microcontrolador con el puerto USB de la computadora.

![Placa Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

La Arduino Leonardo se parece a la UNO en su aspecto y en muchos otros sentidos. Pero al estar basada en el ATmega32u4, tiene la ventaja de integrar la comunicación USB. Esto le permite emular periféricos como ratones y teclados, por lo que es especialmente útil en proyectos que interactúan directamente con una computadora.

### **Arduino Micro**

La placa Micro es básicamente una versión más pequeña de la Leonardo. Si necesitas una placa con funciones USB que ocupe poco espacio, esta es para ti. Su pequeño tamaño la hace ideal para proyectos compactos.

### **Arduino Nano**

*La placa Nano es básicamente una versión más pequeña de la UNO.*

Igual que la Micro, está diseñada para encajar en una protoboard: sus dos filas de pines coinciden con la separación estándar. Así es fácil construir prototipos sin soldar y con muy pocos cables.

### **Arduino Mega**

Si quieres más pines de entrada y salida, elige una Arduino Mega. Está basada en el microcontrolador ATmega2560 y diseñada para proyectos que necesitan más líneas de E/S, más memoria de programa y más RAM.

Tiene 54 pines digitales de entrada/salida (15 de ellos utilizables como salidas PWM), 16 entradas analógicas, 4 UART (puertos serie por hardware), una conexión USB y un conector de alimentación.

La Mega es excelente para proyectos complejos que requieren varios sensores, grandes cantidades de datos o ambas cosas. Por ejemplo, robótica, grandes instalaciones de LED o registro detallado de datos.

### **Arduino Due**

La Arduino Due está basada en un procesador ARM de 32 bits. Tiene la misma cantidad de pines digitales de entrada/salida que la Arduino Mega, pero es mucho más potente.

Tiene 54 pines digitales de entrada/salida (12 de ellos utilizables como salidas PWM), 12 entradas analógicas, 4 UART (puertos serie por hardware), un oscilador de cristal de 84 MHz, una conexión compatible con USB OTG, 2 DAC (convertidores digital-analógico), 2 TWI, un conector de alimentación, un conector SPI y un conector JTAG.

La Due es perfecta para aplicaciones más exigentes que requieren procesamiento rápido, cálculos complejos o mediciones analógicas de alta precisión.

### **Arduino Giga**

La Arduino GIGA R1 WiFi es una placa nueva, de un tamaño similar al de la Mega y la Due, pero con algunas funciones especiales adicionales.

Tiene Wi-Fi y Bluetooth, así que puedes conectarla fácilmente a otros dispositivos o a internet.

Además, su microcontrolador tiene dos núcleos en lugar de uno. Uno funciona a 480 MHz y el otro a 240 MHz, y pueden comunicarse entre sí. Esto significa que podrías usar dos lenguajes de programación, Arduino y MicroPython, al mismo tiempo.

También incluye algunos conectores adicionales que facilitan la construcción de tu proyecto: un conector USB-A, un jack de 3.5 mm (como el de unos auriculares), un conector USB-C, un conector JTAG y un conector para cámara.

### **Arduino MKR**

La familia MKR es un conjunto de placas y módulos que se pueden combinar para crear proyectos geniales sin cableado adicional. Cada placa (excepto la MKR Zero) incluye un módulo de radio que le permite conectarse por Wi-Fi, Bluetooth, LoRa, Sigfox o NB-IoT.

### **Arduino Portenta**

La Arduino Portenta es una placa diseñada para tareas pesadas.

Es perfecta para trabajos industriales, cálculos complejos y control de robots. La placa principal, la Portenta H7, tiene un procesador de doble núcleo que maneja muy bien las tareas exigentes.

Tiene Wi-Fi y Bluetooth, y algunas versiones incluso pueden conectarse a redes móviles.

### Más tutoriales de Arduino

- [Conceptos básicos de programación en Arduino](/component/arduino)

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Diodo.](/component/diode)
- [Transformador.](/component/transformer)
- [Resonador cerámico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusible.](/component/fuse)
- [Micrófono electret.](/component/electret-micro)
- [Cristal de cuarzo.](/component/quartz)
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [TDA3886 (CI de audio).](/component/tda3886)
- [LM386 (CI de audio).](/component/lm386)
