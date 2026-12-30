title: Como funciona um transformador? Elevador e abaixador
description: Aprenda os fundamentos dos transformadores elétricos, a indução eletromagnética e como eles alteram a tensão CA com segurança e eficiência.
image: /component_transfo.png

# Transformador  

O transformador é um dispositivo elétrico passivo que transfere energia elétrica de um circuito de corrente alternada (CA) para um ou mais outros circuitos, aumentando (**elevador**) ou diminuindo (**abaixador**) a tensão. Ele funciona com base no princípio da **indução eletromagnética**.  

---

## **Pontos principais sobre os transformadores**  

### **Funcionamento básico:**  
1. **Bobina primária:** quando uma corrente alternada percorre a bobina primária (o enrolamento ligado à fonte de energia), ela cria um campo magnético alternado no núcleo do transformador.  
2. **Núcleo:** o núcleo, normalmente feito de ferro doce laminado, concentra e guia esse campo magnético.  
3. **Bobina secundária:** o campo magnético alternado que atravessa o núcleo induz uma tensão alternada na bobina secundária (o enrolamento ligado à carga).  
4. **Transformação da tensão:** a relação entre o número de espiras da bobina primária (**N₁**) e o da secundária (**N₂**) determina a mudança de tensão:  
   - **Transformador elevador:** se a bobina secundária tem **mais espiras** que a primária, a tensão de saída é **maior** que a de entrada.  
   - **Transformador abaixador:** se a bobina secundária tem **menos espiras** que a primária, a tensão de saída é **menor** que a de entrada.  

### **Características principais:**  
✔ **Funciona apenas com CA:** a indução exige um **campo magnético variável**. A corrente contínua (CC) produz um campo magnético constante e, portanto, **não pode induzir tensão** na bobina secundária.  
✔ **Dispositivo passivo:** ele **não gera** energia elétrica, apenas a **transfere e transforma**.  
✔ **Sem contato elétrico direto:** a energia é transferida pelo campo magnético, o que proporciona **isolação galvânica** entre os circuitos primário e secundário.  
✔ **Conservação da potência (idealmente):** a potência de entrada (tensão × corrente) é igual à potência de saída (desprezando as perdas). Assim, se a tensão aumenta, a corrente diminui, e vice-versa.  

### **Aplicações comuns:**  
- **Distribuição de energia elétrica:** essencial para transmitir eletricidade a longas distâncias em **altas tensões** (para minimizar as perdas) e reduzi-la a níveis seguros para uso doméstico e industrial.  
- **Alimentação de dispositivos eletrônicos:** muitos aparelhos eletrônicos usam transformadores para reduzir a tensão da rede (por exemplo, 230 V ou 120 V) à tensão exigida pelos circuitos internos (por exemplo, 12 V, 5 V).  
- **Isolação galvânica:** usado para separar eletricamente dois circuitos, evitando choques elétricos ou laços de terra.  
- **Casamento de impedâncias:** em circuitos de áudio e de comunicação, os transformadores casam a impedância entre estágios para **maximizar a transferência do sinal**.  

---

### **Tipos de transformador**  
| Tipo | Função | Exemplo de uso |  
|------|----------|------------|  
| **Elevador** | Aumenta a tensão | Usinas → transmissão em alta tensão |  
| **Abaixador** | Diminui a tensão | Subestações → residências (230 V/120 V) |  
| **Isolador** | Proporciona separação elétrica | Equipamentos médicos, instrumentos de laboratório |  
| **Autotransformador** | Enrolamento único com derivações | Ajuste de tensão em equipamentos industriais |  

### **Eficiência e perdas**  
Os transformadores são muito eficientes (normalmente **95–99%**), mas há perdas devido a:  
- **Perdas no cobre** (aquecimento I²R nos enrolamentos)  
- **Perdas no ferro** (correntes parasitas e histerese no núcleo)  
- **Fluxo de dispersão** (campo magnético que não enlaça as duas bobinas)  

### *Veja outros componentes:*
- [Resistor.](/component/resistance)
- [Capacitor.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Tiristor.](/component/thyristor)
- [Indutor.](/component/inductor)
- [Optoacoplador.](/component/optoCoupler)
- [Regulador.](/component/regulator)
- [Diodo.](/component/diode)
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
