title: O que são DIAC e TRIAC? Tiristores bidirecionais
description: Veja como o DIAC e o TRIAC funcionam como chaves bidirecionais para controlar a potência com eficiência em circuitos de corrente alternada (CA).
image: /component_all_diac.png

# DIAC/TRIAC

O **DIAC** (Diode for Alternating Current, diodo para corrente alternada) e o **TRIAC** (Triode for Alternating Current, triodo para corrente alternada) são dois tipos de tiristores bidirecionais usados em circuitos de corrente alternada (CA) para controlar a potência de aparelhos elétricos. Veja a explicação de cada um:  

---

## **DIAC**  
### **Definição:**  
O DIAC é um **diodo bidirecional de dois terminais** que só conduz corrente elétrica depois que sua **tensão de disparo (VBO)** é atingida momentaneamente. Ele pertence à família dos tiristores, mas **não tem terminal de gate**.  

### **Funcionamento:**  
- O DIAC permanece em **estado de não condução** enquanto a tensão entre seus terminais estiver abaixo da tensão de disparo.  
- Quando a tensão ultrapassa esse valor em **qualquer um dos sentidos**, o DIAC passa a conduzir de repente.  
- Ele continua conduzindo até que a corrente que o atravessa caia abaixo de um certo valor, chamado **corrente de manutenção (IH)**, e então volta ao estado de não condução.  

### **Características principais:**  
✔ **Bidirecional** – Conduz corrente nos dois sentidos.  
✔ **Sem terminal de gate** – O disparo depende apenas da tensão entre seus terminais.  
✔ **Tensão de disparo simétrica** – A tensão de disparo normalmente é a mesma nos dois sentidos.  
✔ **Usado principalmente como dispositivo de disparo** de outros tiristores, sobretudo TRIACs.  

### **Principais aplicações:**  
- **Circuitos de disparo de TRIACs** (por exemplo, em dimmers e controles de velocidade de motores).  
- **Circuitos de proteção contra sobretensão.**  
- **Disparo de lâmpadas de neon.**  

---

## **TRIAC**  
### **Definição:**  
O TRIAC é um **tiristor bidirecional de três terminais** (dois terminais principais e um gate) usado para **controle de potência em CA**. Ele pode ser visto como **dois SCRs (tiristores unidirecionais) ligados em antiparalelo com os gates interligados.**  

### **Funcionamento:**  
- O TRIAC pode conduzir corrente nos **dois sentidos** entre seus terminais principais quando recebe uma **corrente de gate** adequada.  
- Depois de disparado, ele **continua conduzindo** mesmo que o sinal de gate seja retirado, desde que a corrente principal não caia abaixo da **corrente de manutenção**.  
- Ele desliga quando a corrente principal se aproxima de zero, no fim de cada semiciclo da tensão CA.  

### **Características principais:**  
✔ **Bidirecional** – Pode controlar a corrente nos dois sentidos da tensão CA.  
✔ **Terminal de gate** – O disparo é controlado por um sinal aplicado ao gate.  
✔ **Pode ser disparado por sinais de gate positivos ou negativos**, qualquer que seja a polaridade da tensão entre os terminais principais.  
✔ **Suporta potências maiores** que os DIACs.  

### **Principais aplicações:**  
- **Dimmers de iluminação.**  
- **Controle de velocidade de motores CA** (ventiladores, motores pequenos).  
- **Controles de aquecimento.**  
- **Relés de estado sólido para CA.**  
- **Circuitos de chaveamento em CA.**  

---

### **Resumo comparativo**  
| Característica | DIAC | TRIAC |
|--------------|------|-------|
| **Terminais** | 2 (A1, A2) | 3 (MT1, MT2, Gate) |
| **Disparo** | Por tensão (VBO) | Por corrente de gate |
| **Condução** | Bidirecional | Bidirecional |
| **Terminal de gate?** | Não | Sim |
| **Uso típico** | Disparo de TRIACs | Controle de potência em circuitos CA |

### **Resumindo:**  
- **DIAC** = **dispositivo de disparo** (sem gate, comutação controlada por tensão).  
- **TRIAC** = **dispositivo de controle de potência** (controlado pelo gate, usado em dimmers e controles de motores).  

Os dois são essenciais para a **regulação de potência em CA**, e em muitos circuitos o DIAC é o **disparador** do TRIAC.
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
- [LM386 (CI de áudio).](/component/lm386)
- [TDA3886 (CI de áudio).](/component/tda3886)
- [74HCxx (CI lógico).](/component/serie74hcxx)
