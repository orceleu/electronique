title: リニアレギュレータとは？78xx・LM317・LDOの違いと使い方
description: リニアレギュレータの解説です。入力電圧や負荷電流が変わっても出力電圧を一定に保つ仕組み、発熱の注意点、78xxシリーズ、LM317、LDOの特徴がわかります。
image: /component_all_regulator.png

# リニアレギュレータ  

リニアレギュレータは、入力電圧、負荷電流、温度が変わっても出力電圧を一定に保つ電子回路です。内部のトランジスタを線形（リニア）領域で動作させ、余分な電圧を熱として逃がすことから、この名前で呼ばれます。  

簡単に言うと、変動する入力電圧から、決められた安定した出力電圧を作る部品です。  
![リニアレギュレータの種類](/componentOpen/types_of_regulators.png)

## **LM317を使った可変電圧レギュレータの回路図：**  

![リニアレギュレータの回路図](/componentOpen/schematics_regulator.png)
![7805レギュレータの回路図](/componentOpen/7805_schematic.png)

### **要点：**  

- **一定の出力電圧：** これが主な役割です。電源を供給する機器が正しく動作するための、安定した電圧を確保します。  
- **発熱：** 余分な電圧（入力電圧と出力電圧の差）に負荷電流を掛けた電力が、熱として放出されます。効率が下がり、ヒートシンクが必要になることも多いため、これがリニアレギュレータの最大の弱点です。  
- **簡単で低ノイズ：** リニアレギュレータは一般に使い方が簡単で、出力電圧のノイズがとても小さくなります。  

### **代表的なリニアレギュレータの例：**  

1. **LDO（低ドロップアウトレギュレータ）：**  
   - 入力と出力の電圧差（ドロップアウト電圧）が小さくても動作するように最適化されたリニアレギュレータです。  
   - 入力電圧が必要な出力電圧より少しだけ高い場合、一般的なリニアレギュレータより効率的です。  
   - 電池駆動の機器で広く使われています。  

2. **LM317：**  
   - 可変型のリニア電圧レギュレータです。  
   - 2つの外付け抵抗で出力電圧を設定できます。  
   - 幅広い出力電圧と、十分な出力電流が得られます。  

3. **78xxシリーズ：**  
   - 正電圧の固定出力リニアレギュレータです。  
   - 「xx」は固定の出力電圧を表します（たとえば7805は+5V、7812は+12V）。  
   - 使い方が簡単で入手しやすく、安定した正電圧を得るのに便利です。  
   - 対になる**79xxシリーズ**は、安定した負電圧を出力します（たとえば7905は-5V）。  

---
### *ほかの部品も見る：*
- [抵抗](/component/resistance)
- [コンデンサ](/component/capacitor)
- [トランジスタ](/component/transistor)
- [サイリスタ](/component/thyristor)
- [コイル](/component/inductor)
- [フォトカプラ](/component/optoCoupler)
- [ダイオード](/component/diode)
- [ホール効果センサ](/component/hallSensor)
- [DIAC・TRIAC](/component/diac)
- [変圧器（トランス）](/component/transformer)
- [セラミック発振子](/component/ceramic-resonator)
- [リレー](/component/relay)
- [ヒューズ](/component/fuse)
- [エレクトレットマイク](/component/electret-micro)
- [水晶振動子](/component/quartz)
- [NE555（タイマーIC）](/component/NE555)
- [TL494（PWM制御IC）](/component/tl494)
- [TDA2822（オーディオIC）](/component/tda2822)
- [LM386（オーディオIC）](/component/lm386)
- [TDA3886（オーディオIC）](/component/tda3886)
- [74HCxx（ロジックIC）](/component/serie74hcxx)
