title: Serie 74HCxx: puertas lógicas CMOS, lista y funciones
description: Guía de la familia 74HCxx (CMOS de alta velocidad): funciones lógicas, puertas NAND, inversores y registros de desplazamiento para circuitos digitales.
image: /74hcxx.png

# 74HCXX

La «serie 74HCxx» es una familia muy popular de circuitos integrados lógicos digitales con tecnología CMOS (Complementary Metal-Oxide-Semiconductor) de alta velocidad. Pertenece a la gran serie 7400 de circuitos lógicos, que incluye varias tecnologías (TTL, LS, HCT, etc.). Las letras «xx» representan un número que identifica la función lógica del circuito (por ejemplo, el 74HC00 contiene cuatro puertas NAND de 2 entradas, el 74HC04 seis inversores, el 74HC32 cuatro puertas OR de 2 entradas, etc.).

### Circuitos integrados 74HCxx comunes

| Referencia | Función |
|-----------|----------|
| 74HC00 | Cuatro puertas NAND de 2 entradas |
| 74HC02 | Cuatro puertas NOR de 2 entradas |
| 74HC04 | Seis inversores (puertas NOT) |
| 74HC08 | Cuatro puertas AND de 2 entradas |
| 74HC32 | Cuatro puertas OR de 2 entradas |
| 74HC74 | Dos flip-flops tipo D con preset y clear |
| 74HC138 | Decodificador/demultiplexor de 3 a 8 líneas |
| 74HC139 | Dos decodificadores/demultiplexores de 2 a 4 líneas |
| 74HC151 | Multiplexor de 8 a 1 |
| 74HC153 | Dos multiplexores de 4 a 1 |
| 74HC164 | Registro de desplazamiento de 8 bits, entrada serie/salida paralelo |
| 74HC165 | Registro de desplazamiento de 8 bits, entrada paralelo/salida serie |
| 74HC573 | Ocho latches transparentes tipo D (3 estados) |
| 74HC574 | Ocho flip-flops tipo D (3 estados) |
| 74HC595 | Registro de desplazamiento de 8 bits con registro de almacenamiento a la salida (3 estados) |

Esta tabla muestra algunos de los circuitos más habituales de la serie 74HCxx. Hay muchos otros en esta familia, con una gran variedad de funciones lógicas para distintas necesidades de la electrónica digital.

### Características detalladas de la serie 74HCxx

## 1. Tecnología CMOS de alta velocidad (HCMOS)

| Característica | Descripción |
|---------------|-------------|
| Bajo consumo | El consumo de corriente estático (cuando las entradas no cambian de estado) es muy bajo, ideal para aplicaciones con pilas o batería |
| Alta velocidad de conmutación | «HC» significa High-speed CMOS: ofrece velocidades comparables a las de la TTL 74LS y conserva el bajo consumo de la tecnología CMOS |
| Amplio rango de alimentación | Normalmente de 2 V a 6 V, con más flexibilidad de diseño que la TTL |
| Alta inmunidad al ruido | Mejor inmunidad al ruido que la TTL, porque los umbrales de entrada son proporcionales a la tensión de alimentación |
| Alta impedancia de entrada | La impedancia de entrada, muy alta, permite conectar más entradas a una misma salida (alto fan-out) |
| Sensibilidad a la ESD | Más sensible a las descargas electrostáticas que la TTL: hay que manipularla con precaución |

## 2. Compatibilidad y funciones lógicas

| Característica | Descripción |
|---------|-------------|
| Funciones lógicas estándar | Incluye puertas básicas (AND, NAND, OR, NOR, XOR, NOT), flip-flops, contadores, registros de desplazamiento, multiplexores, decodificadores, buffers y transceptores de bus |
| Compatibilidad de pines | Diseñada para ser compatible pin a pin con muchos circuitos de la serie TTL 74LS (aunque hay que tener en cuenta las diferencias de niveles de tensión) |
| Variantes HCT | La serie 74HCTxx tiene umbrales de entrada compatibles con TTL y mantiene niveles de salida CMOS |

## 3. Características eléctricas típicas

| Parámetro | Valor |
|-----------|-------|
| Tensión de alimentación (VCC) | De 2 V a 6 V (con características especificadas a 2 V, 4.5 V y 6 V) |
| Corriente de alimentación estática (ICC) | Muy baja, normalmente unos pocos microamperios (µA) |
| Niveles de tensión de entrada (VIL máx.) | Aproximadamente 0.3 × VCC: 0.5 V a 2 V, 1.35 V a 4.5 V y 1.8 V a 6 V |
| Niveles de tensión de entrada (VIH mín.) | Aproximadamente 0.7 × VCC: 1.5 V a 2 V, 3.15 V a 4.5 V y 4.2 V a 6 V |
| Niveles de tensión de salida (VOL máx.) | Muy cerca de 0 V con baja corriente de salida |
| Niveles de tensión de salida (VOH mín.) | Muy cerca de VCC con baja corriente de salida |
| Corriente de salida (IOH/IOL) | Capacidad moderada para suministrar o absorber corriente (unos pocos mA) |
| Retardo de propagación (tpd) | Normalmente unos pocos nanosegundos (ns) |

### 4. Aplicaciones comunes
Los circuitos 74HCxx se usan en una gran variedad de aplicaciones de electrónica digital, entre ellas:
- Lógica de control y de interfaz
- Sistemas digitales basados en microcontroladores
- Automatización y robótica
- Instrumentación electrónica
- Sistemas embebidos
- Proyectos electrónicos educativos y de aficionados
- «Glue logic» (lógica de unión) para conectar los componentes de un sistema digital

### Resumen
La serie 74HCxx es una familia de circuitos lógicos CMOS de alta velocidad que ofrece bajo consumo, buena velocidad de conmutación, un amplio rango de tensión de funcionamiento y compatibilidad con muchas funciones lógicas TTL. Es una solución versátil para distintas aplicaciones digitales.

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
