<div align="center">

<img src="../assets/magnt-logo.png" alt="Logo magnt: Kỹ thuật dịch ngược cho mọi thứ" width="200">

# magnt: Kỹ thuật dịch ngược cho mọi thứ

**Thấy một tính năng bạn thích? Hiểu cách nó hoạt động, đến tận mức mã nhị phân.**

Hãy hỏi tác nhân lập trình của bạn về một ứng dụng, trò chơi hay trang web. magnt giúp nó nhìn vào bên trong,<br />
giải thích cách một tính năng hoạt động, đưa ra bằng chứng và làm một phiên bản cho dự án của bạn.

[![Số sao GitHub](https://img.shields.io/github/stars/heldworld/rea?style=flat-square&logo=github)](https://github.com/heldworld/rea/stargazers)
[![Giấy phép MIT](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](../../LICENSE)

<sub>[English](../../README.md) · [简体中文](README_zh.md) · [繁體中文](README_zh-TW.md) · [日本語](README_ja.md) · [한국어](README_ko.md) · [Türkçe](README_tr.md) · [Русский](README_ru.md) · **Tiếng Việt** · [ไทย](README_th.md) · [Deutsch](README_de.md) · [Español](README_es.md) · [Français](README_fr.md) · [Українська](README_uk.md) · [Polski](README_pl.md) · [Português (Brasil)](README_pt-BR.md) · [العربية](README_ar.md) · [فارسی](README_fa.md) · [Bahasa Indonesia](README_id.md) · [Italiano](README_it.md) · [Ελληνικά](README_el.md) · [മലയാളം](README_ml.md) · [Roman Urdu](README_ur-Latn.md) · [Română](README_ro.md) · [Български](README_bg.md) · [हिन्दी](README_hi.md) · [Nederlands](README_nl.md) · [বাংলা](README_bn.md)</sub>

<a href="../getting-started/installation.md"><img alt="Bắt đầu" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a>

<br />

<img src="../assets/readme/hero.jpg" alt="Tác nhân lập trình của bạn hỏi magnt xem /usr/bin/true làm gì. magnt mở chương trình trong Hopper, tìm điểm bắt đầu tại 0x100000368 và cho thấy hai lệnh: mov w0, #0x0 và ret. Chương trình báo thành công rồi thoát." width="1000" />

<sub>magnt mở một chương trình thật trong Hopper cho tác nhân. Câu trả lời đi kèm những lệnh làm cơ sở cho nó.</sub>

</div>

## magnt làm gì

Bạn thấy một tính năng trong ứng dụng và muốn có nó trong sản phẩm của mình?
Hãy nhờ tác nhân của bạn điều tra bằng magnt. Tác nhân có thể kiểm tra ứng dụng
mà không cần mã nguồn, giải thích cách tính năng hoạt động, đưa ra bằng chứng
và làm một phiên bản cho dự án của bạn.

magnt kết nối tác nhân của bạn với các công cụ kiểm tra tệp nhị phân mã máy, ứng
dụng JavaScript và Electron, assembly .NET và trang web. Bạn cũng có thể dùng
các công cụ đó từ terminal. Việc phân tích chạy trên máy tính của bạn, và mỗi
kết luận đều đi kèm bằng chứng cùng những giới hạn của nó.

## Bắt đầu

Khi đã cài [Node.js](https://nodejs.org/), hãy chạy
lệnh này trong một thư mục đáng tin cậy, nằm ngoài dự án bạn định phân tích:

```bash
npm install --global https://github.com/heldworld/rea/releases/latest/download/magnt.tgz
magnt setup
```

Chọn tác nhân của bạn, chấp thuận kế hoạch thiết lập, rồi khởi động lại tác
nhân. Bước thiết lập sẽ sao lưu cấu hình hiện có trước. Phân tích mã máy có thể
dùng Hopper, Ghidra, IDA hoặc Kuna nếu bạn có sẵn; bước thiết lập có thể cài
Hopper cho bạn sau khi hỏi ý kiến. Sau đó hãy thử
[cuộc điều tra đầu tiên của bạn](../getting-started/mcp-prompts.md).

Để cập nhật sau này, hãy chạy `magnt update` rồi `magnt setup`, hoặc nhờ tác tử
của bạn cập nhật magnt. Chỉ tải magnt từ kho này.

Bước thiết lập hoạt động với các [tác nhân được hỗ trợ](../getting-started/installation.md#supported-agents);
những tác nhân khác hỗ trợ máy chủ MCP cục bộ có thể dùng
[đăng ký thủ công](../getting-started/installation.md#mcp-registry).
[Hướng dẫn cài đặt](../getting-started/installation.md) cũng nói về cập nhật và
khắc phục sự cố.

## Các ví dụ tiêu biểu

### Trò chơi khủng long: thay đổi tốc độ chạy

<img src="../assets/readme/dino.jpg" alt="Trò chơi khủng long được làm lại, đang giữa cú nhảy, có thanh trượt tốc độ, bên cạnh câu trả lời của tác nhân: tốc độ bắt đầu ở 6 và tăng thêm 0,001 sau mỗi lần cập nhật, miễn là vẫn dưới 13." width="800" />

Tìm quy tắc khiến trò chơi nhanh dần, rồi làm lại trò chơi với một thanh trượt
tốc độ.

### Notion: lần theo thao tác sao chép từ trang đến bộ nhớ tạm

<img src="../assets/readme/notion.jpg" alt="Đường đi của thao tác sao chép trong Notion, từ trang qua preload và tiến trình chính đến bộ nhớ tạm của Electron, nối với nhau qua kênh notion:clipboard:write." width="800" />

Lần theo từng bước cách ứng dụng Notion trên máy tính sao chép văn bản và HTML,
kèm mã ở mỗi bước.

### Aegis: làm lại mã đăng nhập của một ứng dụng Android

<img src="../assets/readme/aegis.jpg" alt="Bản demo đổi một thời điểm trên đồng hồ thành một khối 30 giây và một mã sáu chữ số, bên cạnh câu trả lời của tác nhân: ứng dụng kết hợp số thứ tự của khối với khóa tài khoản." width="800" />

Tìm cách ứng dụng xác thực Aegis tạo mã đăng nhập sáu chữ số, rồi làm lại phép
tính đó với một chiếc đồng hồ bạn có thể chỉnh.

### DX-Ball: khôi phục cách phân bổ âm thanh trái phải của trò chơi

<img src="../assets/readme/dx-ball.jpg" alt="Phép tính phân bổ âm thanh của DX-Ball, từ hàm tại 0x00406400 đến mã C được duy trì, đã kiểm tra với 3.205 trường hợp từ bản gốc." width="800" />

Khôi phục cách vị trí của viên gạch quyết định bạn nghe tiếng va chạm từ phía
nào, và kiểm tra mã C làm lại so với bản gốc trong 3.205 trường hợp.
[Kho mã tái dựng](https://github.com/N0zoM1z0/dx-ball)

### CTF: giải một bài kiểm tra flag

<img src="../assets/readme/ctf.jpg" alt="Một mặt nạ của chương trình kiểm tra flag chọn ra đúng một vị trí, bên cạnh câu trả lời của tác nhân: 26 mặt nạ cho 26 phương trình, và giải chúng sẽ ra flag." width="800" />

Tìm các phép kiểm tra trong thử thách masked squares của DownUnderCTF, biến
chúng thành phương trình và xác nhận flag bằng chương trình gốc.

### TH04: khôi phục các vòng đạn của một trò chơi DOS

<img src="../assets/readme/th04.jpg" alt="Hai vòng 16 viên đạn, một vòng cố định và một vòng nhắm vào người chơi, cách nhau 16 đơn vị góc." width="800" />

Tìm cách trò chơi PC-98 này rải một vòng đạn và nhắm nó vào người chơi.
[Kho mã tái dựng](https://github.com/N0zoM1z0/th04)

Bạn đã dùng magnt cho điều gì đó thú vị? Hãy chia sẻ trong một
[issue](https://github.com/heldworld/rea/issues) hoặc một
[pull request](https://github.com/heldworld/rea/pulls), kèm đối tượng, câu hỏi của
bạn và những gì bạn tìm ra.

## Cách magnt hoạt động

1. **Bạn hỏi** tác nhân về một ứng dụng, trò chơi hay trang web trên máy tính
   của bạn.
2. **magnt nhìn vào bên trong** giúp tác nhân, dùng các công cụ như Hopper, Ghidra
   hoặc IDA, và tìm ra đoạn mã đứng sau tính năng.
3. **Tác nhân đọc bằng chứng**: đoạn mã, nơi nó được dùng và những gì vẫn chưa
   biết. Tác nhân có thể hỏi magnt thêm.
4. **Tác nhân dùng những gì đã học** để giải thích tính năng, hoặc để làm và
   kiểm thử một phiên bản cho dự án của bạn.

Tác nhân kết nối với magnt qua MCP, và công cụ dòng lệnh chạy đúng các bước đó.

<a id="current-status"></a>

## Những gì bạn có thể phân tích

magnt hỗ trợ tệp nhị phân mã máy, ứng dụng JavaScript và Electron, trang web,
assembly .NET, ứng dụng Android, firmware, cùng hoạt động khi chạy và hoạt động
mạng đã được ghi lại. Xem
[các đối tượng được hỗ trợ và yêu cầu](../reference/supported-targets.md) và
các [hướng dẫn](../README.md).

Tác nhân cũng có thể xem bên trong một chương trình khi nó đang chạy, chẳng hạn
để đọc bộ nhớ của nó, bằng Frida hoặc, trên Linux, bằng GDB hay Rizin.

<a id="choosing-a-deep-analysis-provider"></a>

Để dịch ngược mã máy, hãy chọn một công cụ phân tích hỗ trợ định dạng đối tượng
và hệ điều hành của bạn. Xem
[chọn công cụ phân tích chuyên sâu](../reference/supported-targets.md#choosing-a-deep-analysis-provider). Bạn đã dùng Ghidra hoặc IDA? Xem [dùng Ghidra hoặc IDA với agent AI](../providers/ida-provider.md).

## Đi kèm thêm

- **Một công cụ dòng lệnh.** Chạy cùng kiểu phân tích từ terminal, ví dụ
  `magnt analyze-javascript-application /path/to/app --json`.
  Xem [hướng dẫn CLI và Evidence](../getting-started/cli.md).
- **Môi trường luyện tập cho tác nhân.** Tạo một bản sao cục bộ của phiên duyệt
  web đã ghi lại hoặc của một ứng dụng Linux trên máy tính, để tác nhân luyện
  tập một nhiệm vụ và tự kiểm tra kết quả. Xem
  [Xây dựng môi trường RL](../agent-environments.md).

## Tài liệu

- [Cài đặt và thiết lập](../getting-started/installation.md): đăng ký tác nhân, cấu hình công cụ phân tích, cập nhật và gỡ cài đặt.
- [Kiểm tra sẵn sàng và khắc phục sự cố](../getting-started/installation.md#check-readiness-for-your-task): chẩn đoán một tác nhân hoặc một công cụ phân tích.
- [CLI và Evidence](../getting-started/cli.md): lệnh, chọn công cụ phân tích, snapshot, nhập/xuất và mã thoát.
- [Hợp đồng MCP](../reference/mcp-contracts.md) và [lời nhắc cho tác nhân](../getting-started/mcp-prompts.md): kết quả công cụ, phiên làm việc và các cuộc điều tra có hướng dẫn.
- [Danh mục công cụ](../reference/mcp-contracts.md#generated-catalog): danh sách được tạo tự động gồm công cụ, công cụ phân tích và lệnh CLI.

Báo cáo lỗ hổng bảo mật theo [SECURITY.md](../../SECURITY.md).

## Đóng góp

Chúng tôi rất mong bạn giúp phát triển magnt! [Mở issue](https://github.com/heldworld/rea/issues)
để báo lỗi hoặc đề xuất tính năng, hoặc
[gửi pull request](https://github.com/heldworld/rea/pulls) để cải thiện mã hay
tài liệu. Xem [CONTRIBUTING.md](../../CONTRIBUTING.md) về thiết lập môi trường
phát triển và các bước kiểm tra, và
[hướng dẫn kiểm thử](../development/testing.md) về các luồng xác minh.

Cảm ơn tất cả những ai đang dùng magnt, báo lỗi, thử nghiệm bản dựng và đóng góp
bản sửa lỗi.

## Miễn trừ trách nhiệm

Xem [DISCLAIMER.md](../../DISCLAIMER.md) để biết hướng dẫn sử dụng có trách nhiệm.

Lập trường của dự án về việc sử dụng trái phép hoặc trái pháp luật áp dụng cho
mọi phiên bản magnt, mọi kênh phân phối và mọi nền tảng; mỗi bản sao vẫn giữ các
giấy phép áp dụng cho nó.

magnt dành cho nghiên cứu, giáo dục, khả năng tương tác, bảo tồn phần mềm và phân
tích phần mềm bạn sở hữu hoặc được phép kiểm tra, trong khuôn khổ pháp luật.

## Giấy phép

[MIT](../../LICENSE)

Mã do magnt viết được cấp phép theo MIT. Tài liệu của bên thứ ba vẫn giữ giấy
phép và thông báo bản quyền riêng; xem
[Thông báo về bên thứ ba](../../THIRD_PARTY_NOTICES.md) để biết danh sách thành
phần phụ thuộc, các văn bản giấy phép được giữ nguyên và điều khoản của công cụ
bên ngoài.

**Bạn phải có được hợp pháp và được phép sử dụng các công cụ thương mại**, bao
gồm IDA Pro / trình dịch ngược Hex-Rays, Hopper và JEB, theo giấy phép áp dụng
của chúng. magnt không cấp giấy phép, khóa hay quyền kích hoạt cho bất kỳ công cụ
nào. Bản dùng thử và bản demo vẫn tuân theo điều khoản của nhà cung cấp, bao gồm
các giới hạn về người dùng, tính năng, tự động hóa và chia sẻ kết quả. Không
được phép dùng bản bẻ khóa, khóa bị đánh cắp, chia sẻ khóa trái phép hoặc vượt
qua các giới hạn của giấy phép. Hướng dẫn này không sửa đổi giấy phép MIT hay
giấy phép của bên thứ ba.
