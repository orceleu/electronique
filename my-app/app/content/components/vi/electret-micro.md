title: Micro electret là gì? Nguyên lý, các loại và ứng dụng
description: Tìm hiểu micro tụ điện electret: điện tích tĩnh điện có sẵn bên trong giúp nó rất phù hợp với điện thoại và thiết bị di động.
image: /component_micro.png

# Micro electret

Micro electret là một loại micro tụ điện (micro condenser), dùng vật liệu electret mang điện tích tĩnh điện vĩnh cửu. Khác với micro condenser truyền thống cần điện áp phân cực từ bên ngoài, micro electret đã có sẵn điện tích này, nên đơn giản hơn, nhỏ hơn và thường rẻ hơn. Chúng cực kỳ phổ biến trong rất nhiều ứng dụng, từ điện thoại di động đến hệ thống thu âm chuyên nghiệp.

*Dưới đây là phần giải thích chi tiết về micro electret:*

## 1. **Nguyên lý hoạt động**
Micro electret hoạt động dựa trên sự thay đổi điện dung của một tụ điện do sóng âm gây ra. Nó gồm hai phần chính tạo thành một tụ điện:

- **Màng rung:** Một màng mỏng (thường bằng nhựa Mylar hoặc Teflon) phủ vật liệu dẫn điện (thường là lớp vàng hoặc nhôm mỏng). Màng này là một bản cực của tụ và rung theo sóng âm đi tới.
- **Bản cực sau (backplate):** Một tấm kim loại cố định, là bản cực còn lại của tụ. Một trong hai bản cực này (thường là bản cực sau, đôi khi là màng rung) được làm bằng vật liệu electret.

## **Electret là gì?**  
Electret là vật liệu điện môi (cách điện) đã được phân cực điện vĩnh cửu. Sự phân cực này tương tự như từ hóa vĩnh cửu của nam châm. Khi đã được nạp, electret giữ điện tích bên trong trong thời gian rất dài (hàng chục, thậm chí hàng trăm năm) mà không cần nguồn điện bên ngoài. Các vật liệu electret phổ biến gồm một số polymer như Teflon FEP, polycarbonate và polypropylene, được nạp điện tích bằng cách đặt vào điện trường mạnh trong quá trình sản xuất hoặc bằng cách bắn phá electron.

**Âm thanh được chuyển thành tín hiệu điện như thế nào:**
1. **Sóng âm:** Sự biến thiên áp suất không khí do sóng âm gây ra làm màng rung của micro dao động.
2. **Thay đổi điện dung:** Khoảng cách giữa màng rung và bản cực sau cố định (electret) thay đổi theo dao động này. Vì điện dung của tụ tỷ lệ nghịch với khoảng cách giữa hai bản cực (C = εA/d, trong đó C là điện dung, ε là hằng số điện môi tuyệt đối của vật liệu giữa hai bản cực, A là diện tích bản cực và d là khoảng cách giữa chúng), điện dung của tụ tạo bởi màng rung và bản cực sau biến thiên theo sóng âm.
3. **Thay đổi điện áp:** Electret mang điện tích vĩnh cửu nên giữ cho điện tích trên tụ không đổi. Khi điện dung thay đổi do màng rung chuyển động, điện áp giữa hai bản cực buộc phải thay đổi (Q = CV, trong đó Q là điện tích, C là điện dung và V là điện áp). Vì Q không đổi (nhờ electret), C thay đổi sẽ làm V thay đổi.
4. **Khuếch đại bằng FET tích hợp:** Biến thiên điện áp do tụ electret tạo ra rất nhỏ và có trở kháng ra rất cao. Để tín hiệu này dùng được, hầu hết micro electret tích hợp một transistor hiệu ứng trường (FET) ngay trong vỏ micro. FET đóng vai trò bộ chuyển đổi trở kháng (hay bộ đệm), biến trở kháng cao của tụ thành trở kháng ra thấp hơn nhiều, giúp truyền tín hiệu đi xa hơn mà không suy hao đáng kể. FET cần một nguồn nuôi nhỏ từ bên ngoài (thường từ 1.5 V đến 10 V) để hoạt động. Nguồn này thường được gọi là "điện áp phân cực" dù nó không dùng để phân cực bản thân electret.
5. **Tín hiệu ra:** Ngõ ra của FET là tín hiệu điện áp xoay chiều, thể hiện biến thiên áp suất âm thanh mà màng rung thu được.

## 2. **Các thành phần chính của micro electret**
- **Capsule electret:** Trái tim của micro, chứa màng rung, bản cực sau (có electret) và thường có cả FET phối hợp trở kháng. Nó thường rất nhỏ (đường kính vài milimét).
- **Màng rung:** Màng dao động phủ vật liệu dẫn điện.
- **Bản cực sau (electret):** Tấm cố định làm bằng vật liệu electret, hoặc tấm kim loại có gắn vật liệu electret.
- **FET (transistor hiệu ứng trường):** Bộ chuyển đổi trở kháng tích hợp trong capsule hoặc nằm rất gần nó. Nó cần nguồn nuôi bên ngoài để hoạt động.
- **Vỏ:** Bảo vệ các thành phần bên trong và là phần cơ khí để lắp micro.
- **Đầu nối ngõ ra:** Cho phép nối micro với preamp hoặc thiết bị thu âm khác. Các đầu nối phổ biến gồm TRS (jack), XLR và đầu nối riêng của một số thiết bị.

## 3. **Các loại micro electret**
Có thể phân loại micro electret theo nhiều tiêu chí:

### **Loại màng rung:**
  - *Micro electret màng (foil electret):* Bản thân màng rung là một lá mỏng bằng vật liệu electret.
  - *Micro back electret:* Electret được tích hợp vào bản cực sau. Đây là loại phổ biến nhất.
  - *Micro front electret:* Electret nằm ở mặt trong của nắp trước.

### **Tính định hướng (búp hướng thu):** Như mọi loại micro, micro electret có nhiều kiểu định hướng, quyết định độ nhạy với âm thanh đến từ các hướng khác nhau:
  - *Đa hướng (omnidirectional):* Nhạy với âm thanh từ mọi hướng.
  - *Cardioid:* Nhạy hơn với âm thanh từ phía trước và loại bỏ âm thanh từ phía sau.
  - *Supercardioid và hypercardioid:* Định hướng hẹp hơn cardioid, vẫn nhạy một chút ở phía sau.
  - *Hai hướng (hình số 8):* Nhạy với âm thanh từ phía trước và phía sau, loại bỏ âm thanh từ hai bên.

### **Kiểu ngõ ra:**
  - *Micro hai dây:* Có hai dây nối: một dây cho tín hiệu ra và nguồn của FET, dây kia là mass.
  - *Micro ba dây:* Có ba dây: một dây tín hiệu ra, một dây nguồn cho FET và một dây mass riêng.

## **Ứng dụng:**
  - *Micro cho điện thoại di động và thiết bị cầm tay:* Nhỏ, nhẹ và tiêu thụ ít điện.
  - *Micro cho headset và tai nghe:* Thường được thu nhỏ, có hướng thu cardioid để tách giọng nói khỏi tiếng ồn xung quanh.
  - *Micro cài áo (lavalier):* Micro nhỏ, đa hướng hoặc cardioid, dùng khi phỏng vấn và thuyết trình.
  - *Micro thu âm (nghiệp dư và chuyên nghiệp):* Có nhiều kiểu định hướng và mức chất lượng âm thanh.
  - *Micro cho hệ thống giám sát và an ninh.*

### 4. **Ưu điểm của micro electret**
- **Đơn giản và nhỏ gọn:** Không cần điện áp phân cực bên ngoài phức tạp nên thiết kế có thể rất nhỏ gọn.
- **Giá thấp hơn:** Nhìn chung rẻ hơn khi sản xuất so với micro condenser phân cực từ bên ngoài.
- **Tiêu thụ ít điện:** Bộ khuếch đại FET tích hợp tiêu thụ rất ít dòng, lý tưởng cho thiết bị cầm tay chạy pin.
- **Độ nhạy và đáp ứng tần số tốt:** Trong nhiều ứng dụng, độ nhạy và đáp ứng tần số của chúng có thể sánh với micro condenser truyền thống.
- **Khá bền:** Tuy nhạy với va đập cơ học mạnh, chúng nhìn chung bền hơn một số loại micro khác.

### 5. **Nhược điểm của micro electret**
- **Tuổi thọ của electret:** Dù điện tích electret được thiết kế để tồn tại rất lâu, nó vẫn có thể suy giảm dần theo thời gian, nhất là trong điều kiện nhiệt độ và độ ẩm khắc nghiệt, khiến độ nhạy giảm.
- **Chất lượng âm thanh không đồng đều:** Chất lượng có thể khác nhau nhiều tùy thiết kế và chất lượng linh kiện. Các mẫu giá rẻ có thể nhiễu hơn và đáp ứng tần số kém phẳng hơn so với micro condenser phòng thu chất lượng cao.
- **Cần nguồn nuôi (cho FET):** Dù capsule không cần phân cực, micro vẫn cần một nguồn nhỏ cho FET tích hợp.
- **Nhạy với nhiễu điện từ (EMI):**
Mạch khuếch đại tích hợp có thể bị nhiễu nếu micro không được bọc chống nhiễu đúng cách.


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
- [Thạch anh.](/component/quartz)
- [NE555 (IC định thời).](/component/NE555)
- [TL494 (IC PWM).](/component/tl494)
- [TDA2822 (IC âm thanh).](/component/tda2822)
- [LM386 (IC âm thanh).](/component/lm386)
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [74HCxx (IC logic).](/component/serie74hcxx)
