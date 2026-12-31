title: DIAC và TRIAC là gì? Thyristor hai chiều
description: Tìm hiểu cách DIAC và TRIAC hoạt động như công tắc hai chiều để điều khiển công suất hiệu quả trong mạch điện xoay chiều (AC).
image: /component_all_diac.png

# DIAC/TRIAC

**DIAC** (Diode for Alternating Current) và **TRIAC** (Triode for Alternating Current) là hai loại thyristor hai chiều, dùng trong mạch điện xoay chiều (AC) để điều khiển công suất của các thiết bị điện. Dưới đây là phần giải thích từng loại:  

---

## **DIAC**  
### **Định nghĩa:**  
DIAC là một **diode hai chiều có hai cực**, chỉ dẫn điện sau khi điện áp đạt tới **điện áp đánh thủng (VBO)** của nó trong chốc lát. Nó thuộc họ thyristor nhưng **không có cực cổng**.  

### **Hoạt động:**  
- DIAC ở **trạng thái không dẫn** chừng nào điện áp giữa hai cực còn thấp hơn điện áp đánh thủng.  
- Khi điện áp vượt quá giá trị này theo **bất kỳ chiều nào**, DIAC đột ngột chuyển sang dẫn.  
- Nó tiếp tục dẫn cho đến khi dòng điện chạy qua giảm xuống dưới một giá trị nhất định gọi là **dòng duy trì (IH)**, lúc đó nó trở về trạng thái không dẫn.  

### **Đặc tính chính:**  
✔ **Hai chiều** – Dẫn điện theo cả hai chiều.  
✔ **Không có cực cổng** – Việc kích dẫn chỉ phụ thuộc vào điện áp giữa hai cực.  
✔ **Điện áp đánh thủng đối xứng** – Điện áp kích dẫn thường bằng nhau ở cả hai chiều.  
✔ **Chủ yếu dùng làm linh kiện kích** cho các thyristor khác, đặc biệt là TRIAC.  

### **Ứng dụng chính:**  
- **Mạch kích TRIAC** (ví dụ trong mạch chỉnh độ sáng đèn, điều khiển tốc độ động cơ).  
- **Mạch bảo vệ quá áp.**  
- **Khởi động đèn huỳnh quang.**  

---

## **TRIAC**  
### **Định nghĩa:**  
TRIAC là một **thyristor hai chiều có ba cực** (hai cực chính và một cực cổng), dùng để **điều khiển công suất AC**. Có thể xem nó như **hai SCR (thyristor một chiều) mắc song song ngược, với hai cực cổng nối chung.**  

### **Hoạt động:**  
- TRIAC có thể dẫn điện theo **cả hai chiều** giữa hai cực chính khi có **dòng cổng** thích hợp đưa vào.  
- Khi đã được kích, nó **tiếp tục dẫn** ngay cả khi ngắt tín hiệu cổng, miễn là dòng điện chính không giảm xuống dưới **dòng duy trì**.  
- Nó tắt khi dòng điện chính tiến về 0 ở cuối mỗi nửa chu kỳ của điện áp AC.  

### **Đặc tính chính:**  
✔ **Hai chiều** – Điều khiển được dòng điện ở cả hai chiều của điện áp AC.  
✔ **Có cực cổng** – Việc kích dẫn được điều khiển bằng tín hiệu đưa vào cực cổng.  
✔ **Kích được bằng tín hiệu cổng dương hoặc âm**, bất kể cực tính điện áp giữa hai cực chính.  
✔ **Chịu được công suất cao hơn** DIAC.  

### **Ứng dụng chính:**  
- **Mạch chỉnh độ sáng đèn (dimmer).**  
- **Điều khiển tốc độ động cơ AC** (quạt, động cơ nhỏ).  
- **Điều khiển thiết bị gia nhiệt.**  
- **Rơ le bán dẫn AC.**  
- **Mạch đóng cắt AC.**  

---

### **Bảng so sánh**  
| Đặc điểm       | DIAC | TRIAC |
|--------------|------|-------|
| **Số cực** | 2 (A1, A2) | 3 (MT1, MT2, cổng) |
| **Kích dẫn** | Bằng điện áp (VBO) | Bằng dòng cổng |
| **Dẫn điện** | Hai chiều | Hai chiều |
| **Có cực cổng?** | Không | Có |
| **Ứng dụng điển hình** | Kích TRIAC | Điều khiển công suất trong mạch AC |

### **Tóm tắt:**  
- **DIAC** = **Linh kiện kích** (không có cực cổng, đóng cắt theo điện áp).  
- **TRIAC** = **Linh kiện điều khiển công suất** (điều khiển bằng cực cổng, dùng trong dimmer và mạch điều khiển động cơ).  

Cả hai đều thiết yếu cho việc **điều chỉnh công suất AC**; trong nhiều mạch, DIAC đóng vai trò **bộ kích khởi động** cho TRIAC.
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
- [IC ổn áp.](/component/regulator)
- [Diode.](/component/diode)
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
