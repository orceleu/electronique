title: Thạch anh là gì? Mạch dao động chính xác và ổn định
description: Tìm hiểu cách thạch anh dùng hiệu ứng áp điện để tạo tín hiệu clock chính xác, ổn định cho vi điều khiển và thiết bị định thời.
image: /component_all_quartz.png

# Thạch anh

Thạch anh (hay tinh thể thạch anh) là linh kiện điện tử thụ động thiết yếu, chủ yếu dùng để tạo tín hiệu clock chính xác và ổn định trong rất nhiều thiết bị điện tử. Nó khai thác tính áp điện, một tính chất vật lý của tinh thể thạch anh tự nhiên hoặc nhân tạo.

### 1. Thạch anh (vật liệu) là gì?
- **Thành phần hóa học:** Thạch anh là dạng tinh thể của silic dioxit (SiO₂), hợp chất gồm một nguyên tử silic và hai nguyên tử oxy. Đây là một trong những khoáng vật phổ biến nhất trên Trái Đất.
- **Cấu trúc tinh thể:** Thạch anh có cấu trúc tinh thể tam phương, nguồn gốc của tính chất áp điện của nó.
- **Tính áp điện:** Tính chất quan trọng nhất của thạch anh trong điện tử là tính áp điện. Được anh em nhà Curie phát hiện năm 1880, đây là khả năng của một số vật liệu tạo ra điện áp khi chịu ứng suất cơ học (hiệu ứng áp điện thuận) và ngược lại, biến dạng cơ học khi có điện áp đặt vào (hiệu ứng áp điện nghịch).

### 2. Hoạt động của bộ cộng hưởng thạch anh (dao động tinh thể)
Trong điện tử, "thạch anh" thường chỉ bộ cộng hưởng tinh thể thạch anh, bộ phận quyết định tần số của mạch dao động. Nó gồm một lát tinh thể thạch anh mỏng, được cắt và đánh bóng chính xác theo kích thước và hướng xác định so với các trục tinh thể. Các điện cực kim loại (thường là vàng hoặc bạc) được phủ lên hai mặt đối diện của lát này.

## Hoạt động kết hợp cộng hưởng cơ học và tính áp điện:
1. **Đặt điện áp xoay chiều:** Khi đặt điện áp xoay chiều vào các điện cực của thạch anh, tinh thể biến dạng cơ học do hiệu ứng áp điện nghịch.
2. **Cộng hưởng cơ học:** Lát thạch anh có các tần số dao động cơ học tự nhiên, phụ thuộc vào kích thước, hình dạng và cách cắt tinh thể (gọi là "cut"). Nếu tần số của điện áp đặt vào trùng với một trong các tần số cộng hưởng cơ học này, tinh thể rung với biên độ lớn nhất.
3. **Tạo điện áp xoay chiều:** Đến lượt mình, dao động cơ học của tinh thể tạo ra điện áp xoay chiều giữa hai điện cực do hiệu ứng áp điện thuận. Điện áp này có cùng tần số với dao động cơ học.
4. **Cộng hưởng điện:** Ở tần số cộng hưởng cơ học, thạch anh có trở kháng điện rất thấp (cộng hưởng nối tiếp) hoặc rất cao (cộng hưởng song song), hoạt động như một mạch RLC (điện trở-điện cảm-điện dung) có hệ số phẩm chất (Q) rất cao. Hệ số Q cao nghĩa là cộng hưởng rất nhọn và băng thông rất hẹp, cho phép tạo ra tần số rất ổn định và chính xác.

### 3. Đặc tính chính của bộ cộng hưởng thạch anh
- **Tần số cộng hưởng (f₀):** Tần số mà tinh thể rung dễ nhất, do kích thước và cách cắt tinh thể quyết định. Các tần số phổ biến từ vài kilohertz (kHz) đến vài trăm megahertz (MHz).
- **Dung sai tần số:** Mức độ sát giữa tần số cộng hưởng của tinh thể và giá trị danh định, thường tính bằng phần triệu (ppm) hoặc phần trăm (%). Dung sai điển hình từ ±10 ppm đến ±100 ppm.
- **Độ ổn định theo nhiệt độ:** Sự biến thiên của tần số cộng hưởng khi nhiệt độ thay đổi, tính bằng ppm/°C. Các kiểu cắt thạch anh khác nhau (AT-cut, BT-cut, v.v.) có độ ổn định nhiệt khác nhau. AT-cut được dùng nhiều nhất vì ổn định tốt quanh nhiệt độ phòng.
- **Hệ số phẩm chất (Q):** Thước đo độ nhọn của cộng hưởng. Thạch anh có hệ số Q cực cao (từ 10,000 đến vài trăm nghìn), nhờ đó tần số rất ổn định.
- **Điện trở nối tiếp tương đương (ESR):** Điện trở trong hiệu dụng của tinh thể ở tần số cộng hưởng. ESR thấp là điều mong muốn vì nó giảm thiểu tổn hao năng lượng trong mạch dao động.
- **Điện dung tải (CL):** Điện dung bên ngoài do nhà sản xuất quy định, mà với nó tần số cộng hưởng được đảm bảo. Mạch dao động phải tạo ra đúng điện dung này cho tinh thể để có tần số danh định.
- **Chế độ hoạt động (nối tiếp hoặc song song):** Thạch anh có thể dùng ở chế độ cộng hưởng nối tiếp (trở kháng nhỏ nhất, tần số hơi thấp hơn) hoặc cộng hưởng song song (trở kháng lớn nhất, tần số hơi cao hơn). Mạch dao động được thiết kế để dùng thạch anh ở một trong hai chế độ này; datasheet của thạch anh ghi rõ chế độ và điện dung tải tương ứng.
- **Lão hóa:** Sự biến thiên chậm của tần số cộng hưởng theo thời gian, thường tính bằng ppm mỗi năm.

### 4. Ứng dụng của thạch anh
Bộ cộng hưởng thạch anh có mặt khắp nơi trong điện tử nhờ tần số chính xác và ổn định. Các ứng dụng gồm:
- **Mạch dao động clock:** Dùng làm nguồn tín hiệu clock chính xác trong vi điều khiển, vi xử lý, máy tính, đồng hồ đeo tay, đồng hồ treo tường và các mạch số khác. Clock điều khiển nhịp của mọi hoạt động trong mạch.
- **Tần số chuẩn:** Cung cấp tần số chuẩn ổn định cho máy thu/phát vô tuyến, hệ thống truyền thông, thiết bị đo và thiết bị viễn thông.
- **Mạch lọc thạch anh:** Dùng trong mạch xử lý tín hiệu để tạo mạch lọc có độ chọn lọc cao, băng thông hẹp, đặc biệt trong ứng dụng tần số vô tuyến (RF).
- **Cảm biến:** Tính áp điện của thạch anh còn được khai thác trong một số loại cảm biến để đo áp suất, lực, gia tốc và các đại lượng vật lý khác. Ví dụ, cảm biến áp suất thạch anh dựa trên sự thay đổi tần số cộng hưởng của tinh thể khi chịu ứng suất cơ học.
- **Bộ định thời và đồng hồ bấm giờ:** Độ ổn định tần số của thạch anh cho phép định thời và đo thời gian rất chính xác.

### 5. Ưu điểm của bộ cộng hưởng thạch anh
- **Tần số rất chính xác và ổn định:** Hệ số Q cao mang lại độ ổn định vượt trội so với mạch LC hoặc RC.
- **Ít nhạy với thay đổi điện áp và nhiệt độ (với một số kiểu cắt):** Dù nhiệt độ ảnh hưởng nhẹ đến tần số, một số kiểu cắt được thiết kế để giảm thiểu ảnh hưởng này trong một dải nhiệt độ nhất định.
- **Giá tương đối rẻ:** Với nhiều ứng dụng thông dụng, thạch anh là lựa chọn kinh tế.
- **Kích thước nhỏ:** Có các kiểu vỏ nhỏ gọn, phù hợp với PCB hiện đại.
- **Tin cậy và bền lâu:** Tuổi thọ cao khi được dùng đúng thông số.

### 6. Nhược điểm của bộ cộng hưởng thạch anh
- **Nhạy với va đập và rung động cơ học:** Va đập mạnh có thể làm hỏng tinh thể hoặc làm lệch tần số cộng hưởng.
- **Dải tần số giới hạn:** Sản xuất thạch anh cho tần số rất thấp hoặc rất cao có thể phức tạp và tốn kém hơn.
- **Cần mạch dao động tích cực:** Bản thân thạch anh không tự tạo ra dao động. Nó phải được đặt trong một mạch dao động tích cực (thường dùng cổng đảo CMOS hoặc transistor) để tạo ra tín hiệu clock.
  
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
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [LM386 (IC âm thanh).](/component/lm386)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [74HCxx (IC logic).](/component/serie74hcxx)
