# Hướng dẫn cài chatbot 100Bold trên MinAI

Bộ tài liệu trong thư mục này:

| File | Dùng để làm gì |
|---|---|
| `100bold-knowledge-base.md` | Toàn bộ thông tin trên web, đã sắp xếp lại: dịch vụ, ngành, kết quả, founder, liên hệ, chính sách. Upload làm **Knowledge Base** (dạng file hoặc dán vào Rich Text). |
| `100bold-faq.csv` | 60 câu hỏi – trả lời lấy nguyên văn từ các mục FAQ trên web, kèm link trang. Dùng cho mục **FAQs** của Knowledge Base. |
| `100bold-bot-instructions.md` | Lời nhắc cho bot: vai trò, giọng điệu, những điều không được làm (báo giá, hứa kết quả…), khi nào mời đặt lịch, lời chào và các nút gợi ý. Dán vào **Bot prompt / Instructions**. |

## Các bước trên MinAI

1. **Tạo bot:** vào **AI Agents → Conversation AI** → tạo bot mới, đặt tên "100Bold Assistant". Chế độ: **Auto-pilot** (bot tự trả lời) cho kênh **Website Chat (Live Chat)**.
2. **Knowledge Base:** vào **AI Agents → Knowledge Base** → tạo knowledge base "100Bold Website":
   - **Web Crawler:** thêm `https://100bold.co`, chọn crawl toàn bộ domain (bot sẽ đọc thêm cả trang mới sau này). Nên đặt crawl lại định kỳ nếu MinAI có tùy chọn.
   - **FAQs:** import file `100bold-faq.csv`. Nếu không có nút import, mở file bằng Excel/Google Sheets rồi chép từng cặp hỏi–đáp.
   - **Rich Text / File:** upload `100bold-knowledge-base.md`, hoặc mở file và dán toàn bộ nội dung.
   - Gắn knowledge base này vào bot ở bước 1.
3. **Prompt:** mở `100bold-bot-instructions.md`, chép phần **Prompt** vào ô Bot Prompt / Instructions, chép **Greeting** vào ô lời chào đầu tiên.
4. **Đặt lịch:** trong mục Actions/Goals của bot, bật **Appointment Booking** và chọn lịch đang dùng cho trang Contact (booking widget `oPdza9BB7isKUhMkkyw2`), để bot đặt lịch ngay trong khung chat.
5. **Thu thập liên hệ:** bật tạo/cập nhật contact khi khách để lại tên, email, số điện thoại, và gán tag, ví dụ `website-chat`, để team theo dõi.
6. **Chat widget:** vào **Sites → Chat Widget** → tạo widget, chọn màu chủ đạo **#C8102E**, vị trí **góc dưới bên phải**, gắn bot ở bước 1. Thêm các nút gợi ý nếu có tùy chọn: "What does 100Bold do?", "Which service fits my business?", "Show me results", "Book a call".
7. **Gửi mã cho tôi:** bấm **Get Code** của widget và gửi tôi đoạn mã, hoặc chỉ cần **widget ID** (dãy ký tự trong `data-widget-id="..."`).
8. **Thử bot** trong khung Test của MinAI với vài câu như: "How much does a website cost?" (bot phải không báo giá và mời đặt lịch), "I run a roofing company" (bot phải giới thiệu trang Construction), "Can you guarantee #1 on Google?" (bot phải không hứa).

## Phía website (tôi làm)

Website đã có sẵn chỗ gắn chat. Khi có widget ID, tôi điền vào cấu hình trên Vercel. Từ đó khung chat hiện ở **mọi trang**, ở góc dưới bên phải, và chỉ tải sau khi trang đã hiện xong nên không làm chậm web. Tôi cũng sẽ thêm dòng "Website chat (MinAI)" vào bảng cookie trong trang Privacy.

## Khi nội dung web thay đổi

Mỗi lần sửa nội dung lớn trên web (dịch vụ mới, case study mới, đổi số liệu), nhắn tôi cập nhật lại 3 file này, rồi upload lại vào MinAI. Nếu đã bật Web Crawler crawl định kỳ thì bot cũng tự đọc được trang mới.
