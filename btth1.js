// Sử dụng lệnh prompt() để nhập lần lượt các thông tin sau và lưu vào các biến:
// - Tên người dùng (Ví dụ: "Nguyen Van A")

// - Vai trò (Nhập một trong các từ: "admin", "student", "guest")

// - Số dư tài khoản thẻ (Ví dụ: "50000" hoặc để rỗng/0 nếu hết tiền)

// - Trạng thái thẻ thư viện (Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)

// - Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)
let userName = "Nguyễn văn A";
let role = "student";
let blance = 4000;
let cardStatus = true;
let expirationDate = 5;
let roleMessage = "";
let resultBorrowBook = "";
let fineAmount = 0;

// 2.Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
// - Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".

// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".

// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".

// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".
switch (role) {
  case "admin":
    console.log("Chào Admin, bạn có toàn quyền hệ thống");

    // gán lịa nội dung cho roleMessage
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";

    break;
  case "student":
    console.log("Chào sinh viên, bạn có thể mượn sách");

    // gán lịa nội dung cho roleMessage
    roleMessage = "Chào sinh viên, bạn có thể mượn sách";
    if (userName.trim() && blance > 0 && cardStatus) {
      console.log("ĐƯợc phép mượn sách");

      // 4.Tính phí phạt trả muộn dựa vào số ngày quá hạn:
      // - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".

      // - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.

      // - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.

      // - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".
      if (expirationDate <= 0) {
        console.log("Cảm ơn bạn đã trả đúng hạn");
      } else if (1 <= expirationDate && expirationDate <= 5) {
        console.log("Số tiền phạt là: ", expirationDate * 5000);
        fineAmount = expirationDate * 5000;
      } else if (6 <= expirationDate && expirationDate <= 10) {
        console.log("Số tiền phạt là: ", expirationDate * 10000);
        fineAmount = expirationDate * 10000;
      } else {
        console.log("Số tiền phạt", expirationDate * 200000);
        fineAmount = expirationDate * 200000;
      }
    } else {
      resultBorrowBook = "khong duoc phep muon sach";
      if (!userName.trim()) {
        console.log("Yêu cầu bị từ chối. Lý do: tên người dùng bị bỏ trống");
      } else if (blance <= 0) {
        console.log("Yêu cầu bị từ chối. Lý do: số dư tài khoản ko đủ");
      } else {
        console.log("Yêu cầu bị từ chối. Lý do: thẻ ko hoạt động.");
      }
    }
    break;
  case "guest":
    console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");

    // gán lịa nội dung cho roleMessage
    roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;

  default:
    console.log("Lỗi: Vai trò không hợp lệ!");

    // gán lịa nội dung cho roleMessage
    roleMessage = "Lỗi: Vai trò không hợp lệ!";
    break;
}
// / Sử dụng console.log() và Template String để in ra kết quả với định dạng sau (chú ý các thông tin phải được xử lý đúng như yêu cầu trên):
//  		--- HỆ THỐNG MƯỢN TRẢ ---

// Người dùng: NGUYEN VAN A

// Quyền hạn: Chào sinh viên, bạn có thể mượn sách

// Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH

// Tình trạng trả sách: Quá hạn 7 ngày

// Tiền phạt: 70000 VNĐ

console.log(`

    ------- HỆ THỐNG MƯỢN TRẢ --------

    Người dùng: ${userName.toUpperCase()}

    Quyền hạn: ${roleMessage}
    
    Kết quả mượn: ${resultBorrowBook}
    
    Tình trạng trả sách: ${expirationDate} ngày
    
    Tiền phạt: ${fineAmount}đ
    
`);