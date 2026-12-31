title: Rơ le là gì? Nguyên lý hoạt động, các loại, SPDT
description: Tìm hiểu rơ le điện cơ và rơ le bán dẫn: cách một mạch điều khiển điện áp thấp đóng cắt an toàn các thiết bị điện công suất lớn.
image: /component_relais.png

# Rơ le  
Rơ le (relay) là công tắc điện cơ hoặc điện tử, cho phép điều khiển mạch công suất lớn (hoặc điện áp cao) bằng một mạch điều khiển công suất nhỏ (hoặc điện áp thấp). Nói cách khác, nó đóng vai trò trung gian, giúp một dòng điện nhỏ điều khiển một dòng điện lớn hơn nhiều.  

Để hiểu rõ về rơ le, hãy cùng tìm hiểu những khía cạnh cơ bản, các loại, cách hoạt động, đặc tính chính và ứng dụng của nó:  

## 1. **Nguyên lý hoạt động cơ bản (rơ le điện cơ)**  
Phần lớn rơ le là loại điện cơ, hoạt động theo nguyên lý điện từ. Chúng gồm các bộ phận sau:  
- **Cuộn dây (nam châm điện):** Dây dẫn quấn quanh một lõi sắt từ. Khi có dòng điện chạy qua, cuộn dây sinh ra từ trường.  
- **Phần ứng (tiếp điểm động):** Bộ phận di động (thường bằng kim loại sắt từ) bị từ trường của cuộn dây hút.  
- **Lò xo hồi vị:** Lò xo giữ phần ứng ở vị trí nghỉ khi cuộn dây không có điện.  
- **Tiếp điểm điện:** Nơi nối mạch được điều khiển. Thường có hai loại tiếp điểm:  
  - **Thường mở (NO):** Tiếp điểm mở (mạch bị ngắt) khi cuộn dây không có điện và đóng lại (mạch kín) khi cuộn dây có điện và hút phần ứng.  
  - **Thường đóng (NC):** Tiếp điểm đóng (mạch kín) khi cuộn dây không có điện và mở ra (mạch bị ngắt) khi cuộn dây có điện và hút phần ứng.  
  - **Tiếp điểm chung (COM):** Cực nối với tiếp điểm NO hoặc NC, tùy trạng thái của cuộn dây.  

**Trình tự hoạt động:**  
1. **Mạch điều khiển (công suất nhỏ):** Một dòng điện nhỏ được đưa vào cuộn dây của rơ le.  
2. **Sinh ra từ trường:** Dòng điện chạy qua cuộn dây tạo ra từ trường quanh lõi.  
3. **Hút phần ứng:** Từ trường hút phần ứng, thắng lực của lò xo hồi vị.  
4. **Đổi trạng thái tiếp điểm:** Chuyển động của phần ứng làm các tiếp điểm đổi trạng thái:  
   - Tiếp điểm thường mở (NO) đóng lại, cho dòng điện chạy trong mạch được điều khiển.  
   - Tiếp điểm thường đóng (NC) mở ra, ngắt dòng điện trong mạch được điều khiển.  
5. **Trở về trạng thái ban đầu:** Khi ngắt dòng qua cuộn dây, từ trường biến mất. Lực lò xo hồi vị kéo phần ứng về vị trí ban đầu và các tiếp điểm trở lại trạng thái nghỉ (NO mở, NC đóng).  

## 2. **Các loại rơ le**  
Có rất nhiều loại rơ le, phù hợp với các ứng dụng khác nhau:  
- **Rơ le điện cơ (EMR):** Loại đã mô tả ở trên, dùng nam châm điện để tác động lên tiếp điểm cơ khí. Chúng bền và đóng cắt được dòng lớn.  
- **Rơ le lưỡi gà (reed):** Dùng các tiếp điểm hàn kín trong ống thủy tinh hút chân không hoặc chứa khí trơ. Một nam châm điện bên ngoài tác động lên chúng. Chúng nhanh, tuổi thọ cao, điện trở tiếp xúc thấp nhưng nhạy hơn với va đập và rung động.  
- **Rơ le bán dẫn (SSR):** Không có bộ phận chuyển động. Chúng dùng linh kiện bán dẫn (như thyristor, TRIAC hoặc MOSFET) để đóng cắt dòng điện. Chúng nhanh hơn, êm, tuổi thọ cao hơn và không sinh hồ quang, nhưng có thể sụt áp nhiều hơn và tỏa nhiệt.  
- **Rơ le thời gian:** Tích hợp một cơ cấu (điện tử, khí nén hoặc nhiệt) để tạo độ trễ trước khi tiếp điểm đổi trạng thái, sau khi cấp hoặc ngắt dòng điều khiển.  
- **Rơ le công suất:** Thiết kế để đóng cắt dòng và điện áp cao. Dùng trong công nghiệp, ô tô và thiết bị gia dụng.  
- **Rơ le mini:** Nhỏ và nhẹ, dùng trên PCB để đóng cắt tín hiệu công suất nhỏ đến trung bình.  
- **Rơ le bảo vệ:** Dùng trong hệ thống điện để phát hiện sự cố (quá dòng, thấp áp, v.v.) và tác động máy cắt nhằm bảo vệ thiết bị.  
- **Rơ le ô tô:** Thiết kế riêng cho môi trường khắc nghiệt trên ô tô (rung động, nhiệt độ khắc nghiệt, v.v.).  

### 3. **Đặc tính chính của rơ le**  
- **Điện áp cuộn dây:** Điện áp cần để cấp cho cuộn dây và kích hoạt rơ le. Các mức phổ biến gồm 5V, 12V, 24V DC và 24V, 110V, 230V AC.  
- **Dòng cuộn dây:** Dòng điện mà cuộn dây tiêu thụ ở điện áp điều khiển quy định.  
- **Điện trở cuộn dây:** Điện trở của dây quấn.  
- **Định mức tiếp điểm (điện áp):** Điện áp tối đa mà tiếp điểm đóng cắt được an toàn.  
- **Định mức tiếp điểm (dòng điện):** Dòng điện tối đa mà tiếp điểm đóng cắt được an toàn. Lưu ý rằng khả năng đóng cắt có thể thay đổi theo loại tải (thuần trở, cảm, dung).  
- **Cấu hình tiếp điểm:** Cho biết số lượng và loại tiếp điểm (NO, NC, COM). Các ký hiệu phổ biến gồm:  
  - **SPST (một cực, một hướng):** Một bộ tiếp điểm duy nhất, thường mở (SPST-NO) hoặc thường đóng (SPST-NC).  
  - **SPDT (một cực, hai hướng):** Một tiếp điểm chung có thể nối với một trong hai tiếp điểm khác (một NO và một NC).  
  - **DPST (hai cực, một hướng):** Hai bộ tiếp điểm hoạt động đồng thời, mỗi bộ là NO hoặc NC.  
  - **DPDT (hai cực, hai hướng):** Hai bộ tiếp điểm SPDT hoạt động đồng thời.  
- **Thời gian tác động:** Thời gian cần để tiếp điểm đổi trạng thái sau khi cuộn dây được cấp điện.  
- **Thời gian nhả:** Thời gian cần để tiếp điểm trở về trạng thái nghỉ sau khi ngắt dòng cuộn dây.  
- **Tuổi thọ (cơ & điện):** Số chu kỳ đóng cắt mà rơ le thực hiện được về mặt cơ khí (không tải) và về mặt điện (với tải quy định) trước khi hỏng.  
- **Độ bền điện môi:** Điện áp tối đa mà rơ le chịu được giữa các mạch khác nhau của nó (cuộn dây và tiếp điểm) mà không bị đánh thủng.  
- **Điện trở tiếp xúc:** Điện trở giữa các tiếp điểm khi đóng, nên càng thấp càng tốt để giảm tổn hao công suất.  

### 4. **Ứng dụng của rơ le**  
Rơ le được dùng trong rất nhiều ứng dụng, gồm:  
- **Tự động hóa công nghiệp:** Điều khiển động cơ, van, băng tải và các thiết bị công nghiệp khác.  
- **Ô tô:** Đóng cắt đèn pha, bộ khởi động, còi, v.v.  
- **Thiết bị gia dụng:** Điều khiển bộ phận gia nhiệt, động cơ trong tủ lạnh, máy giặt, v.v.  
- **Viễn thông:** Định tuyến tín hiệu, chuyển mạch.  
- **Hệ thống an ninh:** Kích hoạt báo động, khóa cửa.  
- **Bộ nguồn:** Chuyển mạch, bảo vệ quá tải.  
- **Giao tiếp công suất:** Cho phép mạch logic công suất nhỏ (vi điều khiển, v.v.) điều khiển thiết bị công suất lớn.  
- **Bảo vệ điện:** Phát hiện và cô lập sự cố trên lưới điện.  

### **Ưu điểm của rơ le**  
- **Cách ly galvanic:** Tách biệt về điện giữa mạch điều khiển và mạch được điều khiển, bảo vệ khỏi xung điện áp và các vấn đề về mass.  
- **Khả năng đóng cắt cao:** Rơ le điện cơ đóng cắt được dòng và điện áp lớn.  
- **Dễ dùng:** Tương đối dễ hiểu và dễ đưa vào mạch.  
- **Cấu hình tiếp điểm linh hoạt:** Có nhiều cấu hình tiếp điểm khác nhau để đáp ứng nhiều nhu cầu.  
- **Giá tương đối rẻ (với rơ le điện cơ cơ bản).**  

### **Nhược điểm của rơ le**  
- **Tốc độ đóng cắt giới hạn (rơ le điện cơ):** Các bộ phận chuyển động có quán tính cơ học.  
- **Mòn cơ khí (rơ le điện cơ):** Tiếp điểm có thể mòn theo thời gian, làm giới hạn tuổi thọ.  
- **Tiếng ồn (rơ le điện cơ):** Chuyển động của phần ứng tạo ra tiếng lách cách.  
- **Hồ quang điện (rơ le điện cơ đóng cắt tải cảm):** Cần mạch dập hồ quang.  
- **Cuộn dây tiêu thụ điện:** Cuộn dây cần có dòng điện liên tục để giữ rơ le ở trạng thái tác động.  

### **Kết luận**  
Rơ le là linh kiện thiết yếu trong nhiều hệ thống điện và điện tử, mang lại cách điều khiển mạch công suất lớn tin cậy và linh hoạt bằng tín hiệu điều khiển công suất nhỏ. Việc chọn loại rơ le phụ thuộc vào yêu cầu cụ thể của ứng dụng về dòng điện, điện áp, tốc độ, tuổi thọ và môi trường làm việc.  

---  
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
- [Cầu chì.](/component/fuse)
- [Micro electret.](/component/electret-micro)
- [Thạch anh.](/component/quartz)
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [LM386 (IC âm thanh).](/component/lm386)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [74HCxx (IC logic).](/component/serie74hcxx)
