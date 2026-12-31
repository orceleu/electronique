title: Arduino là gì? Hướng dẫn vi điều khiển cho người mới
description: Bắt đầu với bo mạch Arduino: lập trình điện tử dễ thế nào, cách viết code và tự làm những dự án vi điều khiển đầu tiên của bạn.
image: /arduino/components/board.png

# Arduino là gì và bắt đầu như thế nào?

Arduino là một bo mạch vi điều khiển giúp việc lập trình điện tử trở nên rất dễ dàng. Đây là cách đơn giản để làm quen với vi điều khiển mà tôi đặc biệt khuyên dùng, vì bạn có thể bắt tay ngay vào viết code và làm ra thứ gì đó từ những phút đầu tiên.

Bạn có thể dùng nó để làm những thứ đơn giản như nhấp nháy một đèn LED, cũng như những thứ phức tạp như chế tạo robot kết nối internet. Với Arduino, bạn dễ dàng thực hiện những dự án điện tử thú vị mà không cần học hàng đống lý thuyết. Và nó rất vui!

Bo mạch có nhiều ngõ vào và ngõ ra, được điều khiển bằng những lệnh đơn giản mà bạn viết trong một chương trình trên máy tính.

![Hình ảnh bo mạch Arduino](/arduino/components/board.png)

## Arduino dùng để làm gì?

Arduino là bo mạch có một vi điều khiển, có thể lập trình dễ dàng từ Arduino IDE.

Vi điều khiển là một con chip nhỏ có nhiều chân vào và chân ra. Chẳng hạn, bạn có thể viết code để đặt một ngõ ra ở mức HIGH hoặc LOW. Nếu bạn nối một diode phát quang (LED) vào ngõ ra đó, LED sẽ sáng hoặc tắt tùy theo ngõ ra ở mức HIGH hay LOW.

Điều này thật tuyệt, vì nó có nghĩa là bạn có thể điều khiển những thứ trong thế giới thực bằng code!

Và bạn không chỉ dừng lại ở việc nhấp nháy LED. Bạn có thể tự làm một chiếc điều khiển từ xa, nối một radar để phát hiện nhịp thở của mình, hay làm gần như bất cứ thứ gì bạn nghĩ ra.

Điểm khác biệt giữa Arduino và một vi điều khiển trần là bo Arduino đã có sẵn các linh kiện cần thiết để bạn cắm thẳng vào cổng USB của máy tính. Nó còn đi kèm phần mềm giúp việc viết code và nạp code trở nên cực kỳ dễ dàng.

Ví dụ, bạn có thể làm một máy hiện sóng chỉ với 7 dòng code.

Arduino được thiết kế để thật dễ dùng, kể cả với người không có chuyên môn kỹ thuật. Nhưng chính vì tạo ra một nguyên mẫu chạy được bằng Arduino nhanh và dễ như vậy, nó cũng là công cụ rất hữu ích cho dân chuyên nghiệp.

## Những điều cơ bản về Arduino

Để lập trình Arduino, bạn viết code C++ trong Arduino IDE, sau đó biên dịch và nạp code này vào bo Arduino.

Cấu trúc cơ bản của code mà bạn viết và nạp vào Arduino như sau:

![Hình ảnh code Arduino](/arduino/components/codesimple.png)


Hàm setup() chạy một lần mỗi khi bạn cấp nguồn cho Arduino. Đây là nơi bạn thiết lập mọi thứ chương trình cần, chẳng hạn chân nào là ngõ vào, chân nào là ngõ ra.

Hàm loop() bắt đầu sau khi hàm setup() chạy xong và lặp đi lặp lại cho đến khi bạn ngắt nguồn Arduino.

![Hình ảnh code Arduino](/arduino/components/ide.png)

## *Ngõ vào và ngõ ra*

Ngõ vào và ngõ ra là các chân của Arduino mà bạn dùng để đưa thông tin vào Arduino (ngõ vào) hoặc tác động ra bên ngoài Arduino (ngõ ra).

Ví dụ, nếu nối một LED vào một ngõ ra, bạn có thể bật và tắt đèn bằng lệnh digitalWrite() trong code chương trình:

![Hình ảnh code Arduino](/arduino/components/initializeide.png)

![Hình ảnh bo mạch Arduino](/arduino/components/board2.png)

Bạn cũng có thể nối những thứ khác: một buzzer để tạo âm thanh, hoặc một động cơ để làm vật gì đó chuyển động. Nghĩa là Arduino có thể “làm việc” trong thế giới thực.

Ngõ vào dùng để lấy thông tin về những gì đang diễn ra trong thế giới thực. Ví dụ, bạn có thể kiểm tra nút nhấn có đang được nhấn hay không bằng lệnh digitalRead(). Hoặc bạn có thể đo nhiệt độ trong phòng bằng cách nối một cảm biến nhiệt độ và dùng lệnh analogRead().

Bằng cách kết hợp ngõ vào và ngõ ra với vài lệnh logic cơ bản, bạn có thể làm cho mọi việc diễn ra tự động. Chẳng hạn, dùng một tia laser để phát hiện có người đi qua cửa, rồi phát tiếng “ding-dong” báo cho nhân viên cửa hàng biết có khách vừa bước vào.

## Tổng quan về các bo Arduino

![Các loại bo Arduino phổ biến](/arduino/components/component_type_arduino.png)

Có rất nhiều bo Arduino khác nhau. Tại thời điểm viết bài này, cửa hàng chính thức của Arduino có 52 loại bo. Tôi thường khuyên bạn bắt đầu học Arduino với bo UNO hoặc Leonardo. Hai bo này gần như tương đương, nhưng Leonardo có thêm vài tính năng USB.

Nếu bạn có nhu cầu đặc biệt, như nhiều ngõ vào/ra, WiFi, khả năng xử lý mạnh hơn hay bo nhỏ gọn, thì đây là tổng quan về các loại bo Arduino chính:

### **Arduino UNO**

Đây là bo Arduino “kinh điển” mà hầu hết mọi người đều bắt đầu. Kích thước của nó dễ thao tác, và bạn có thể dễ dàng nối dây cắm sang breadboard để kết nối linh kiện.

Bo có 14 chân vào/ra số (trong đó 6 chân dùng được làm ngõ ra PWM), 6 ngõ vào analog, một cổng USB và một jack nguồn.

Nó dựa trên vi điều khiển ATmega328P, vốn không tích hợp giao tiếp USB. Thay vào đó, bo dùng một bộ xử lý phụ để chuyển đổi USB sang serial, nối vi điều khiển với cổng USB của máy tính.


![Hình ảnh bo mạch Arduino UNO](/arduino/components/board.png)

### **Arduino Leonardo**

Arduino Leonardo trông giống UNO và tương tự về nhiều mặt. Nhưng vì dựa trên ATmega32u4, nó có lợi thế là giao tiếp USB tích hợp sẵn. Nhờ đó, bo có thể giả lập các thiết bị ngoại vi của máy tính như chuột và bàn phím, đặc biệt hữu ích cho những dự án tương tác trực tiếp với máy tính.

### **Arduino Micro**

Bo Micro về cơ bản là phiên bản nhỏ hơn của Leonardo. Nếu bạn cần một bo có chức năng USB mà không chiếm nhiều chỗ thì đây là lựa chọn dành cho bạn. Kích thước nhỏ khiến nó lý tưởng cho các dự án nhỏ gọn.

### **Arduino Nano**

*Bo Nano về cơ bản là phiên bản nhỏ hơn của bo UNO.*

Giống như Micro, nó được thiết kế để cắm vừa breadboard, với hai hàng chân khớp với khoảng cách lỗ tiêu chuẩn của breadboard. Nhờ vậy, bạn dễ dàng làm nguyên mẫu mà không cần hàn.

### **Arduino Mega**

Nếu muốn có nhiều chân vào và chân ra hơn, bạn nên chọn bo Arduino Mega. Nó dựa trên vi điều khiển ATmega2560 và được thiết kế cho những dự án cần nhiều đường I/O, nhiều bộ nhớ chương trình và nhiều RAM hơn.

Bo có 54 chân vào/ra số (trong đó 15 chân dùng được làm ngõ ra PWM), 16 ngõ vào analog, 4 UART (cổng serial phần cứng), một cổng USB và một jack nguồn.

Mega rất phù hợp với các dự án phức tạp cần nhiều cảm biến, lượng dữ liệu lớn hoặc cả hai. Ví dụ: robot, hệ thống LED cỡ lớn hoặc ghi dữ liệu chi tiết.

### **Arduino Due**

Arduino Due dựa trên bộ xử lý ARM 32-bit. Nó có cùng số chân vào/ra số với Arduino Mega, chỉ là mạnh hơn nhiều.

Bo có 54 chân vào/ra số (trong đó 12 chân dùng được làm ngõ ra PWM), 12 ngõ vào analog, 4 UART (cổng serial phần cứng), xung nhịp 84 MHz, một cổng USB hỗ trợ OTG, 2 DAC (chuyển đổi số sang analog), 2 TWI, một jack nguồn, một đầu nối SPI và một đầu nối JTAG.

Due là lựa chọn hoàn hảo cho các ứng dụng đòi hỏi cao: xử lý tốc độ cao, tính toán phức tạp hoặc đo analog với độ chính xác cao.

### **Arduino Giga**

Arduino GIGA R1 WiFi là một bo mới, kích thước gần bằng Mega và Due nhưng có thêm vài tính năng đặc biệt.

Bo có cả Wi-Fi và Bluetooth, nên bạn dễ dàng kết nối nó với các thiết bị khác hoặc với internet.

Vi điều khiển của nó có hai nhân thay vì một. Một nhân chạy ở 480 MHz, nhân kia ở 240 MHz, và chúng có thể trao đổi với nhau. Nghĩa là bạn có thể dùng đồng thời hai ngôn ngữ lập trình: Arduino và MicroPython.

Bo còn có thêm vài loại đầu nối giúp việc thực hiện dự án dễ dàng hơn, gồm đầu nối USB-A, jack 3.5mm (như giắc tai nghe), đầu nối USB-C, đầu nối JTAG và đầu nối camera.


### **Arduino Mkr**

Dòng MKR là tập hợp các bo mạch và module có thể kết hợp với nhau để tạo ra những dự án thú vị mà không cần đi thêm dây. Mỗi bo (trừ MKR Zero) đều có một module vô tuyến riêng, cho phép kết nối qua Wi-Fi, Bluetooth, LoRa, Sigfox hoặc NB-IoT.

### **Arduino Portenta**

Arduino Portenta là bo mạch được thiết kế cho những công việc nặng.

Nó rất phù hợp với các ứng dụng công nghiệp, tính toán phức tạp và điều khiển robot. Bo chính, Portenta H7, có bộ xử lý hai nhân xử lý rất tốt các tác vụ đòi hỏi cao.

Bo có Wi-Fi và Bluetooth, một số phiên bản còn kết nối được với mạng di động.

### Thêm hướng dẫn về Arduino

- [Lập trình Arduino cơ bản](/component/arduino)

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
- [TDA3886 (IC âm thanh).](/component/tda3886)
- [LM386 (IC âm thanh).](/component/lm386)
