title: DIAC y TRIAC: qué son, cómo funcionan y diferencias
description: Descubre cómo el DIAC y el TRIAC, tiristores bidireccionales, actúan como interruptores para controlar la potencia en corriente alterna (AC).
image: /component_all_diac.png

# DIAC/TRIAC

El **DIAC** (Diode for Alternating Current) y el **TRIAC** (Triode for Alternating Current) son dos tipos de tiristores bidireccionales que se usan en circuitos de corriente alterna (AC) para controlar la potencia de los aparatos eléctricos. Aquí tienes una explicación de cada uno:  

---

## **DIAC**  
### **Definición:**  
Un DIAC es un **diodo bidireccional de dos terminales** que solo conduce corriente después de alcanzar momentáneamente su **tensión de ruptura (VBO)**. Pertenece a la familia de los tiristores, pero **no tiene puerta (gate)**.  

### **Funcionamiento:**  
- El DIAC permanece en **estado de no conducción** mientras la tensión entre sus terminales sea inferior a su tensión de ruptura.  
- Cuando la tensión supera ese valor en **cualquiera de los dos sentidos**, el DIAC empieza a conducir de golpe.  
- Sigue conduciendo hasta que la corriente que lo atraviesa cae por debajo de cierto valor, llamado **corriente de mantenimiento (IH)**; entonces vuelve al estado de no conducción.  

### **Características principales:**  
✔ **Bidireccional** – conduce corriente en ambos sentidos.  
✔ **Sin puerta** – la activación depende únicamente de la tensión entre sus terminales.  
✔ **Tensión de ruptura simétrica** – la tensión de disparo suele ser la misma en ambos sentidos.  
✔ **Se usa sobre todo como elemento de disparo** de otros tiristores, en especial de los TRIAC.  

### **Aplicaciones principales:**  
- **Circuitos de disparo de TRIAC** (por ejemplo, en reguladores de luz y controles de velocidad de motores).  
- **Circuitos de protección contra sobretensiones.**  
- **Encendido de lámparas de neón.**  

---

## **TRIAC**  
### **Definición:**  
Un TRIAC es un **tiristor bidireccional de tres terminales** (dos terminales principales y una puerta) que se usa para el **control de potencia en AC**. Se puede ver como **dos SCR (tiristores unidireccionales) conectados en antiparalelo con las puertas unidas.**  

### **Funcionamiento:**  
- El TRIAC puede conducir corriente en **ambos sentidos** entre sus dos terminales principales cuando se aplica una **corriente de puerta** adecuada.  
- Una vez disparado, **sigue conduciendo** aunque se retire la señal de puerta, siempre que la corriente principal no caiga por debajo de la **corriente de mantenimiento**.  
- Se apaga cuando la corriente principal se acerca a cero, al final de cada semiciclo de la tensión alterna.  

### **Características principales:**  
✔ **Bidireccional** – puede controlar la corriente en los dos sentidos de la tensión alterna.  
✔ **Terminal de puerta** – la activación se controla con una señal aplicada a la puerta.  
✔ **Se puede disparar con señales de puerta positivas o negativas**, sin importar la polaridad de la tensión entre los terminales principales.  
✔ **Maneja potencias más altas** que el DIAC.  

### **Aplicaciones principales:**  
- **Reguladores de luz (dimmers).**  
- **Control de velocidad de motores AC** (ventiladores, motores pequeños).  
- **Control de calefacción.**  
- **Relés de estado sólido para AC.**  
- **Circuitos de conmutación en AC.**  

---

### **Resumen comparativo**  
| Característica | DIAC | TRIAC |
|--------------|------|-------|
| **Terminales** | 2 (A1, A2) | 3 (MT1, MT2, puerta) |
| **Disparo** | Por tensión (VBO) | Por corriente de puerta |
| **Conducción** | Bidireccional | Bidireccional |
| **¿Tiene puerta?** | No | Sí |
| **Uso típico** | Disparo de TRIAC | Control de potencia en circuitos AC |

### **En pocas palabras:**  
- **DIAC** = **elemento de disparo** (sin puerta, conmutación controlada por tensión).  
- **TRIAC** = **elemento de control de potencia** (controlado por la puerta, usado en dimmers y controles de motores).  

Ambos son esenciales para la **regulación de potencia en AC**, y en muchos circuitos el DIAC actúa como **disparador** del TRIAC.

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
- [LM386 (CI de audio).](/component/lm386)
- [TDA3886 (CI de audio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
