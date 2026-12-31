title: Tụ điện là gì? Các loại, chức năng và ký hiệu
description: Tìm hiểu cách tụ điện tích trữ năng lượng trong điện trường, các loại tụ, vật liệu điện môi và ký hiệu trên sơ đồ mạch.
image: /component_all_capacitor.png

# Tụ điện

Tụ điện là linh kiện điện tử thụ động dùng để tích trữ năng lượng điện trong điện trường. Nó hoạt động như một bể chứa điện, gồm hai bản cực dẫn điện (gọi là điện cực) cách nhau bởi một vật liệu cách điện (gọi là điện môi). Khi đặt một điện áp lên hai bản cực, các điện tích trái dấu tích tụ trên mỗi bản và tạo ra điện trường.  

Có nhiều loại tụ điện, khác nhau về cấu tạo và cách hoạt động. Hãy quan sát các loại tụ cùng ký hiệu tương ứng.  
![Các loại tụ điện khác nhau về cấu tạo và cách hoạt động.](/componentOpen/types_of_capacitors.png)

**Hoạt động:**  
*Nạp:* Khi đặt điện áp vào, electron tích tụ trên một bản cực và làm nó tích điện âm, trong khi bản kia mất electron và tích điện dương.  
*Xả:* Khi ngắt điện áp, tụ điện có thể giải phóng năng lượng đã tích trữ.  

## Đặc tính chính:
*Điện dung (C):* Đo bằng farad (F), cho biết lượng điện tích mà tụ tích trữ được ở một điện áp nhất định. Điện dung phụ thuộc vào diện tích bản cực, khoảng cách giữa chúng và bản chất của điện môi.  
*Điện áp định mức:* Điện áp tối đa mà tụ chịu được mà không có nguy cơ bị đánh thủng (hỏng lớp điện môi).  

**Ứng dụng:**  
- **Lọc:** Trong bộ nguồn, để san phẳng điện áp.  
- **Tích trữ năng lượng:** Trong các mạch điện tử, để cung cấp công suất tức thời.  
- **Ghép tầng & khử nhiễu nguồn (coupling & decoupling):** Để chặn dòng điện một chiều (DC) nhưng cho dòng điện xoay chiều (AC) đi qua.  
- **Định thời:** Trong các mạch định thời (như mạch dao động).  

## Các loại

## Tụ có phân cực:

### **Tụ hóa**
![Tụ hóa là loại tụ có phân cực dùng chất điện phân](/componentOpen/electrolytic_cap.png)

Tụ hóa (tụ điện phân) là loại tụ có phân cực, dùng chất điện phân (lỏng hoặc rắn) làm một trong hai điện cực để đạt điện dung lớn trong kích thước nhỏ gọn. Đây là một trong những loại tụ được dùng nhiều nhất trong điện tử, nhất là ở các mạch cần điện dung lớn. Tụ hóa có điện dung cao (từ microfarad (µF) đến farad (F)) nhưng điện áp định mức bị giới hạn.  

*Ứng dụng:*  
 *Lọc nguồn:* San phẳng điện áp DC sau khi chỉnh lưu (ví dụ C1).
 ![Sơ đồ lọc nguồn: san phẳng điện áp DC sau khi chỉnh lưu](/componentOpen/diodebridge.png)
 *Ghép AC:* Trong mạch âm thanh, để chặn DC và cho tín hiệu AC đi qua.  
 *Tích trữ năng lượng:* Trong các mạch cần điện dung lớn.  

**Lưu ý:**  
*Đảo cực:* Mắc ngược cực có thể làm tụ hỏng nặng, rò chất điện phân, thậm chí phát nổ.  
*Tuổi thọ:* Tụ hóa có tuổi thọ giới hạn, nhất là khi phải làm việc ở nhiệt độ cao.  

---  

## Tụ không phân cực:  

### **1.Tụ gốm**


  - Điện môi làm bằng gốm, một vật liệu không dẫn điện.  
  - Tụ gốm thường nhỏ và rẻ.
  
**Đặc tính:**

  - *Không phân cực:* Có thể mắc theo chiều nào cũng được.  
  - *Điện dung nhỏ:* Thường trong khoảng từ picofarad (pF) đến microfarad (µF).  
  - *Hiệu năng ở tần số cao:* Rất tốt ở tần số cao nhờ điện cảm ký sinh thấp.  
  - *Độ ổn định nhiệt:* Rất ổn định với loại C0G/NP0, kém hơn với loại X7R và Y5V.
  
 **Ứng dụng:**  
  - Khử nhiễu nguồn trong mạch số.  
  - Lọc tần số cao.  
  - Mạch RF (tần số vô tuyến).  
*Nhược điểm:*
  - Điện dung nhỏ so với tụ hóa.  
  - Điện dung giảm khi có điện áp DC đặt vào, trừ loại C0G/NP0.  

---  

### **2. Tụ film (tụ màng)**

*Mô tả:*
   Điện môi là một màng nhựa (polyester, polypropylene, polycarbonate, v.v.).  
   Điện cực thường là lớp kim loại phủ lên màng nhựa.  
*Đặc tính:*  
  - Không phân cực: Dùng được trong mạch AC hoặc DC.  
  - Điện dung trung bình: Từ nanofarad (nF) đến microfarad (µF).  
  - Tổn hao thấp: Độ ổn định rất tốt và tiêu tán ít năng lượng.  
  - Tuổi thọ cao: Rất tin cậy và bền.  
 **Ứng dụng:**  
  - Lọc âm thanh (chất lượng âm thanh cao).  
  - Ghép tầng và khử nhiễu nguồn trong mạch analog.  
  - Mạch công suất (loại polypropylene cho điện áp cao).  
 **Nhược điểm:**  
  - Cồng kềnh hơn tụ gốm có cùng điện dung.  
  - Đắt hơn tụ gốm.  

---  

### **3. Tụ biến đổi (tụ xoay)**  
- **Mô tả:**  
  - Loại tụ này có điện dung điều chỉnh được, bằng tay hoặc bằng điện tử.  
  - Tụ thường gồm các lá kim loại di động (rotor) và các lá cố định (stator), cách nhau bởi một lớp điện môi (không khí, gốm, v.v.).  
- **Đặc tính:**  
  - Điện dung điều chỉnh được: Thay đổi theo vị trí các lá.  
  - Dải điện dung: Thường từ vài picofarad (pF) đến vài trăm pF.  
  - Không phân cực: Dùng được trong mạch AC hoặc DC.  
- **Ứng dụng:**  
  - Dò đài trong radio (radio galen hoặc radio transistor đời cũ).  
  - Mạch cộng hưởng RF trong điện tử.  
- **Nhược điểm:**  
  - Dễ hỏng về mặt cơ khí (loại chỉnh tay).  
  - Điện dung hạn chế so với các loại khác.  

---  

### **Đọc giá trị tụ**

**Tụ gốm:**
 ![Cách đọc giá trị tụ gốm](/componentOpen/capacitor_decodage.png)
Đọc giá trị → dùng **công cụ tính**.
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Transistor.](/component/transistor)
- [Diode.](/component/diode)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
- [IC ổn áp.](/component/regulator)
- [Cảm biến Hall.](/component/hallSensor)
- [Diac-Triac.](/component/diac)
- [Máy biến áp.](/component/transformer)
- [Bộ cộng hưởng gốm.](/component/ceramic-resonator)
- [Rơ le.](/component/relay)
- [Cầu chì.](/component/fuse)
- [Micro electret.](/component/electret-micro)
- [Thạch anh.](/component/quartz)
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [LM386 (IC âm thanh).](/component/lm386)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [74HCxx (IC logic).](/component/serie74hcxx)
