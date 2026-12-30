title: Regulador de voltaje lineal: 78XX, LM317 y LDO
description: Todo sobre los reguladores de voltaje lineales: cómo mantienen una salida estable aunque varíe la entrada o la corriente de carga.
image: /component_all_regulator.png

# Regulador lineal  

Un regulador lineal es un circuito electrónico que mantiene constante la tensión de salida aunque varíen la tensión de entrada, la corriente de carga o la temperatura. Disipa la tensión sobrante en forma de calor; se llama «lineal» porque su transistor de potencia trabaja en la zona lineal, como una resistencia variable, y no en conmutación.  

En pocas palabras, es un componente que recibe una tensión de entrada variable y entrega una tensión de salida estable y predeterminada.  
![Tipos de reguladores lineales](/componentOpen/types_of_regulators.png)

## **Esquema de un regulador de tensión ajustable con el LM317:**  

![Esquema de un regulador lineal](/componentOpen/schematics_regulator.png)
![Esquema de un regulador 7805](/componentOpen/7805_schematic.png)

### **Puntos clave:**  

- **Tensión de salida constante:** es su función principal. Garantiza que el dispositivo alimentado reciba la tensión estable que necesita para funcionar bien.  
- **Disipación de calor:** la tensión sobrante (la diferencia entre la tensión de entrada y la de salida) multiplicada por la corriente de carga se disipa en forma de calor. Es la principal limitación de los reguladores lineales, porque reduce su eficiencia y a menudo obliga a usar disipadores.  
- **Sencillez y bajo ruido:** los reguladores lineales suelen ser fáciles de implementar y producen una tensión de salida con muy poco ruido electrónico.  

### **Ejemplos de reguladores lineales comunes:**  

1. **LDO (Low Dropout Regulator, regulador de baja caída):**  
   - Tipo de regulador lineal optimizado para funcionar con una pequeña diferencia de tensión entre la entrada y la salida (la «tensión de dropout»).  
   - Más eficiente que los reguladores lineales estándar cuando la tensión de entrada es apenas superior a la tensión de salida deseada.  
   - Muy usado en aplicaciones con pilas o batería.  

2. **LM317:**  
   - Regulador de tensión lineal ajustable.  
   - Su tensión de salida se ajusta con dos resistencias externas.  
   - Puede ofrecer una amplia gama de tensiones de salida y una corriente de salida razonable.  

3. **Serie 78xx:**  
   - Reguladores de tensión lineales positivos y fijos.  
   - Las «xx» indican la tensión de salida fija (por ejemplo, el 7805 entrega +5 V y el 7812 entrega +12 V).  
   - Fáciles de usar y de conseguir para obtener tensiones positivas reguladas.  
   - La **serie 79xx**, complementaria, proporciona tensiones negativas reguladas (por ejemplo, el 7905 para -5 V).  

---

### *Consulta otros componentes:*
- [Resistencia.](/component/resistance)
- [Condensador.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Inductor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Diodo.](/component/diode)
- [Sensor de efecto Hall.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Transformador.](/component/transformer)
- [Resonador cerámico.](/component/ceramic-resonator)
- [Relé.](/component/relay)
- [Fusible.](/component/fuse)
- [Micrófono electret.](/component/electret-micro)
- [Cristal de cuarzo.](/component/quartz)
- [NE555 (temporizador).](/component/NE555)
- [TL494 (CI PWM).](/component/tl494)
- [TDA2822 (CI de audio).](/component/tda2822)
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
