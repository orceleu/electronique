title: 리니어 레귤레이터란? 78XX, LM317, LDO 정리
description: 리니어 전압 레귤레이터의 모든 것. 입력 전압이나 부하 전류가 변해도 안정적인 출력 전압을 유지하는 원리와 78xx, LM317, LDO의 특징을 알아보세요.
image: /component_all_regulator.png

# 리니어 레귤레이터  

리니어 레귤레이터(선형 레귤레이터)는 입력 전압, 부하 전류, 온도가 변해도 출력 전압을 일정하게 유지하는 전자 회로입니다. 패스 트랜지스터가 선형 영역에서 동작하기 때문에 "리니어"라고 부르며, 남는 전압은 열로 소모됩니다.  

간단히 말해, 변동하는 입력 전압을 받아 미리 정해진 안정적인 출력 전압을 만드는 부품입니다.  
![리니어 레귤레이터의 종류](/componentOpen/types_of_regulators.png)

## **LM317을 이용한 가변 전압 레귤레이터 회로도:**  

![리니어 레귤레이터 회로도](/componentOpen/schematics_regulator.png)
![7805 레귤레이터 회로도](/componentOpen/7805_schematic.png)

### **핵심 사항:**  

- **일정한 출력 전압:** 가장 중요한 기능입니다. 전원을 공급받는 기기가 제대로 동작하는 데 필요한 안정적인 전압을 받도록 보장합니다.  
- **발열:** 남는 전압(입력 전압과 출력 전압의 차이)에 부하 전류를 곱한 만큼의 전력이 열로 소모됩니다. 이는 리니어 레귤레이터의 가장 큰 한계로, 효율을 낮추고 방열판이 필요한 경우가 많습니다.  
- **단순함과 낮은 노이즈:** 리니어 레귤레이터는 일반적으로 구현이 간단하고 출력 전압의 전기적 노이즈가 매우 적습니다.  

### **대표적인 리니어 레귤레이터:**  

1. **LDO(Low Dropout 레귤레이터):**  
   - 입력과 출력의 전압 차이("드롭아웃 전압")가 작아도 동작하도록 최적화된 리니어 레귤레이터입니다.  
   - 입력 전압이 원하는 출력 전압보다 조금만 높아도 동작하므로, 이런 조건에서 일반 리니어 레귤레이터보다 효율적입니다.  
   - 배터리로 동작하는 기기에 널리 사용합니다.  

2. **LM317:**  
   - 가변 리니어 전압 레귤레이터입니다.  
   - 외부 저항 2개로 출력 전압을 설정할 수 있습니다.  
   - 넓은 범위의 출력 전압과 적당한 출력 전류를 제공합니다.  

3. **78xx 시리즈:**  
   - 고정 양전압 리니어 레귤레이터입니다.  
   - "xx"는 고정 출력 전압을 나타냅니다(예: 7805는 +5V, 7812는 +12V 출력).  
   - 사용이 간단하고 쉽게 구할 수 있어 안정화된 양전압을 얻는 데 널리 쓰입니다.  
   - 짝을 이루는 **79xx 시리즈**는 안정화된 음전압을 제공합니다(예: 7905는 -5V).  

---

### *다른 부품 보기:*
- [저항](/component/resistance)
- [커패시터](/component/capacitor)
- [트랜지스터](/component/transistor)
- [사이리스터](/component/thyristor)
- [인덕터](/component/inductor)
- [포토커플러](/component/optoCoupler)
- [다이오드](/component/diode)
- [홀 효과 센서](/component/hallSensor)
- [다이액·트라이액](/component/diac)
- [변압기](/component/transformer)
- [세라믹 레조네이터](/component/ceramic-resonator)
- [릴레이](/component/relay)
- [퓨즈](/component/fuse)
- [일렉트릿 마이크](/component/electret-micro)
- [수정 진동자](/component/quartz)
- [NE555 (타이머 IC)](/component/NE555)
- [TL494 (PWM IC)](/component/tl494)
- [TDA2822 (오디오 IC)](/component/tda2822)
- [LM386 (오디오 IC)](/component/lm386)
- [TDA3886 (오디오 IC)](/component/tda3886)
- [74HCxx (로직 IC)](/component/serie74hcxx)
