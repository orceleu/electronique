title: Cristal de cuarzo: qué es, cómo funciona y oscilador
description: Descubre cómo los cristales de cuarzo usan la piezoelectricidad para generar señales de reloj precisas y estables en microcontroladores y relojes.
image: /component_all_quartz.png

# Cristal de cuarzo

Un cristal de cuarzo (o simplemente cuarzo) es un componente electrónico pasivo esencial que se usa sobre todo para generar señales de reloj precisas y estables en una amplia gama de dispositivos electrónicos. Aprovecha la piezoelectricidad, una propiedad física de los cristales de cuarzo naturales o sintéticos.

### 1. ¿Qué es el cuarzo (material)?
- **Composición química:** el cuarzo es una forma cristalina del dióxido de silicio (SiO₂), un compuesto químico formado por un átomo de silicio y dos de oxígeno. Es uno de los minerales más abundantes de la Tierra.
- **Estructura cristalina:** a temperatura ambiente, el cuarzo tiene una estructura cristalina trigonal, sin centro de simetría, responsable de sus propiedades piezoeléctricas.
- **Piezoelectricidad:** es la propiedad clave del cuarzo para las aplicaciones electrónicas. Descubierta por los hermanos Curie en 1880, la piezoelectricidad es la capacidad de ciertos materiales de generar una tensión eléctrica en respuesta a un esfuerzo mecánico (efecto piezoeléctrico directo) y, a la inversa, de deformarse mecánicamente en respuesta a una tensión eléctrica aplicada (efecto piezoeléctrico inverso).

### 2. Funcionamiento de un resonador de cuarzo (cristal de cuarzo)
En electrónica, un «cuarzo» suele referirse a un resonador de cuarzo, el componente que se conecta a un circuito para formar un oscilador de cristal. Consiste en una lámina delgada de cristal de cuarzo, cortada y pulida con precisión según unas dimensiones y una orientación específicas respecto a sus ejes cristalográficos. En las caras opuestas de la lámina se depositan electrodos metálicos (a menudo de oro o plata).

## El funcionamiento combina resonancia mecánica y piezoelectricidad:
1. **Aplicación de una tensión alterna:** cuando se aplica una tensión alterna a los electrodos del cuarzo, el cristal se deforma mecánicamente por el efecto piezoeléctrico inverso.
2. **Resonancia mecánica:** la lámina de cuarzo tiene frecuencias naturales de vibración mecánica que dependen de sus dimensiones, su forma y la manera en que se cortó (el «corte» del cristal). Si la frecuencia de la tensión aplicada coincide con una de estas frecuencias de resonancia mecánica, el cristal vibra con amplitud máxima.
3. **Generación de una tensión alterna:** la vibración mecánica del cristal genera a su vez una tensión alterna entre los electrodos por el efecto piezoeléctrico directo. Esta tensión tiene la misma frecuencia que la vibración mecánica.
4. **Resonancia eléctrica:** a la frecuencia de resonancia mecánica, el cuarzo presenta una impedancia eléctrica muy baja (resonancia serie) o muy alta (resonancia paralelo) y se comporta como un circuito RLC (resistencia-inductancia-capacitancia) con un factor de calidad (Q) muy alto. Este factor Q elevado significa que la resonancia es muy aguda y el ancho de banda muy estrecho, lo que permite generar frecuencias muy estables y precisas.

### 3. Características principales de un resonador de cuarzo
- **Frecuencia de resonancia (f₀):** frecuencia a la que el cristal vibra con más facilidad, determinada por sus dimensiones y su corte. Las frecuencias comunes van de unos pocos kilohercios (kHz) a varios cientos de megahercios (MHz).
- **Tolerancia de frecuencia:** cuánto se aproxima la frecuencia de resonancia del cristal a su valor nominal; suele expresarse en partes por millón (ppm) o en porcentaje (%). Las tolerancias típicas van de ±10 ppm a ±100 ppm.
- **Estabilidad con la temperatura:** variación de la frecuencia de resonancia con los cambios de temperatura, expresada en ppm/°C. Los distintos cortes de cuarzo (AT, BT, etc.) ofrecen estabilidades diferentes. El corte AT es el más usado por su buena estabilidad alrededor de la temperatura ambiente.
- **Factor de calidad (Q):** medida de lo aguda que es la resonancia. Los cristales de cuarzo tienen factores Q extremadamente altos (de 10 000 a varios cientos de miles), lo que les da una excelente estabilidad de frecuencia.
- **Resistencia serie equivalente (ESR):** resistencia interna efectiva del cristal a su frecuencia de resonancia. Conviene que sea baja, porque así se reducen las pérdidas de energía en el circuito oscilador.
- **Capacitancia de carga (CL):** capacitancia externa especificada por el fabricante del cristal para la que se garantiza la frecuencia de resonancia. El circuito oscilador debe presentar esta capacitancia al cristal para obtener la frecuencia nominal.
- **Modo de funcionamiento (serie o paralelo):** un cristal se puede usar en resonancia serie (impedancia mínima y frecuencia ligeramente más baja) o en resonancia paralelo (impedancia máxima y frecuencia ligeramente más alta). El circuito oscilador se diseña para trabajar con el cristal en uno de estos modos, y la hoja de datos del cristal especifica el modo y la capacitancia de carga correspondiente.
- **Envejecimiento:** variación lenta de la frecuencia de resonancia con el tiempo, expresada normalmente en ppm por año.

### 4. Aplicaciones del cuarzo
Los resonadores de cuarzo están en todas partes en la electrónica por su alta precisión y estabilidad de frecuencia. Sus aplicaciones incluyen:
- **Osciladores de reloj:** fuentes de señales de reloj precisas en microcontroladores, microprocesadores, computadoras, relojes de pulsera, relojes de pared y otros circuitos digitales. El reloj marca el ritmo de todas las operaciones del circuito.
- **Referencias de frecuencia:** proporcionan referencias de frecuencia estables para transmisores y receptores de radio, sistemas de comunicación, instrumentos de medida y equipos de telecomunicaciones.
- **Filtros de cuarzo:** se usan en procesamiento de señales para crear filtros muy selectivos de banda estrecha, sobre todo en radiofrecuencia (RF).
- **Sensores:** la piezoelectricidad del cuarzo también se aprovecha en ciertos sensores para medir presión, fuerza, aceleración y otras magnitudes físicas. Por ejemplo, los sensores de presión de cuarzo usan la variación de la frecuencia de resonancia del cristal bajo esfuerzo mecánico.
- **Temporizadores y cronómetros:** la estabilidad de frecuencia del cuarzo permite temporizadores y cronómetros muy precisos.

### 5. Ventajas de los resonadores de cuarzo
- **Alta precisión y estabilidad de frecuencia:** su alto factor Q ofrece una excelente estabilidad en comparación con los circuitos LC o RC.
- **Baja sensibilidad a las variaciones de tensión y temperatura (en ciertos cortes):** aunque la temperatura afecta ligeramente a la frecuencia, algunos cortes de cuarzo están diseñados para reducir este efecto dentro de un rango de temperatura dado.
- **Costo relativamente bajo:** en muchas aplicaciones comunes, los cristales de cuarzo son económicos.
- **Tamaño pequeño:** disponibles en encapsulados compactos adecuados para los circuitos impresos modernos.
- **Fiabilidad y larga duración:** tienen una vida útil larga cuando se usan dentro de las especificaciones.

### 6. Desventajas de los resonadores de cuarzo
- **Sensibilidad a golpes y vibraciones:** los golpes fuertes pueden dañar el cristal o alterar su frecuencia de resonancia.
- **Rango de frecuencias limitado:** fabricar cristales para frecuencias muy bajas o muy altas puede ser más complejo y costoso.
- **Necesidad de un circuito oscilador activo:** un cristal de cuarzo por sí solo no genera oscilación. Debe integrarse en un circuito oscilador activo (normalmente con un inversor CMOS o un transistor) para producir una señal de reloj.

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
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
