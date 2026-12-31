title: IC ổn áp tuyến tính: 78XX, LM317 và LDO
description: Mọi điều về IC ổn áp tuyến tính: cách giữ điện áp ra ổn định dù điện áp vào hoặc dòng tải thay đổi, cùng sơ đồ LM317 và 7805.
image: /component_all_regulator.png

# IC ổn áp tuyến tính  

Mạch ổn áp tuyến tính là mạch điện tử giữ điện áp ra không đổi dù điện áp vào, dòng tải hoặc nhiệt độ thay đổi. Transistor điều chỉnh nối tiếp của nó làm việc trong vùng tuyến tính, vì thế có tên "tuyến tính", và phần điện áp dư được tiêu tán thành nhiệt.  

Nói ngắn gọn, đây là linh kiện nhận điện áp vào thay đổi và tạo ra điện áp ra ổn định, định trước.  
![Các loại IC ổn áp tuyến tính](/componentOpen/types_of_regulators.png)

## **Sơ đồ mạch ổn áp điều chỉnh được dùng LM317:**  

![Sơ đồ mạch ổn áp tuyến tính](/componentOpen/schematics_regulator.png)
![Sơ đồ mạch ổn áp 7805](/componentOpen/7805_schematic.png)

### **Những điểm chính:**  

- **Điện áp ra không đổi:** Đây là chức năng chính. Nó đảm bảo thiết bị được cấp nguồn nhận đúng điện áp ổn định cần để hoạt động.  
- **Tỏa nhiệt:** Phần điện áp dư (chênh lệch giữa điện áp vào và điện áp ra) nhân với dòng tải được tiêu tán thành nhiệt. Đây là hạn chế chính của ổn áp tuyến tính, vì nó làm giảm hiệu suất và thường phải gắn tản nhiệt.  
- **Đơn giản và ít nhiễu:** Ổn áp tuyến tính nhìn chung dễ thực hiện và cho điện áp ra có rất ít nhiễu điện tử.  

### **Ví dụ về các IC ổn áp tuyến tính thông dụng:**  

1. **LDO (ổn áp sụt áp thấp):**  
   - Loại ổn áp tuyến tính được tối ưu để hoạt động với chênh lệch điện áp nhỏ giữa ngõ vào và ngõ ra ("điện áp dropout").  
   - Hiệu quả hơn ổn áp tuyến tính thường khi điện áp vào chỉ cao hơn một chút so với điện áp ra mong muốn.  
   - Dùng rộng rãi trong ứng dụng chạy pin.  

2. **LM317:**  
   - IC ổn áp tuyến tính điều chỉnh được.  
   - Điện áp ra được đặt bằng hai điện trở ngoài.  
   - Cho dải điện áp ra rộng và dòng ra khá.  

3. **Dòng 78xx:**  
   - IC ổn áp tuyến tính dương cố định.  
   - "xx" cho biết điện áp ra cố định (ví dụ 7805 cho +5V, 7812 cho +12V).  
   - Dễ dùng và dễ mua khi cần điện áp dương ổn định.  
   - **Dòng 79xx** đi cặp với nó, cho điện áp âm ổn định (ví dụ 7905 cho -5V).  

---
### *Xem các linh kiện khác:*
- [Điện trở.](/component/resistance)
- [Tụ điện.](/component/capacitor)
- [Transistor.](/component/transistor)
- [Thyristor.](/component/thyristor)
- [Cuộn cảm.](/component/inductor)
- [Opto (cách ly quang).](/component/optoCoupler)
- [Diode.](/component/diode)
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
