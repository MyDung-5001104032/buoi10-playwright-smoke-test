
# PLAYWRIGHT TEST PLAN
## Dự án: SauceDemo

### 1. Mục tiêu kiểm thử
Kiểm tra các chức năng chính của website SauceDemo bằng Playwright và TypeScript.

### 2. Các trường hợp kiểm thử

#### TC01 - Đăng nhập thành công
- Tiền điều kiện: Website hoạt động.
- Tài khoản: standard_user
- Mật khẩu: secret_sauce
- Thực hiện: Mở trang đăng nhập và nhập thông tin hợp lệ.
- Kết quả mong đợi: Chuyển đến trang inventory.html.

#### TC02 - Đăng nhập tài khoản bị khóa
- Tiền điều kiện: Website hoạt động.
- Tài khoản: locked_out_user
- Mật khẩu: secret_sauce
- Thực hiện: Nhập tài khoản bị khóa.
- Kết quả mong đợi: Hiển thị thông báo lỗi đăng nhập.

#### TC03 - Thêm sản phẩm vào giỏ hàng
- Tiền điều kiện: Đăng nhập bằng standard_user thành công.
- Thực hiện: Thêm sản phẩm Backpack vào giỏ hàng, mở trang giỏ hàng.
- Kết quả mong đợi:
  + Số lượng sản phẩm trên biểu tượng giỏ hàng là 1.
  + Sản phẩm hiển thị trong giỏ hàng.

#### TC04 - Hoàn thành thanh toán
- Tiền điều kiện: Đăng nhập thành công và đã thêm sản phẩm vào giỏ hàng.
- Thực hiện:
  + Mở giỏ hàng.
  + Chọn Checkout.
  + Nhập thông tin khách hàng.
  + Tiếp tục và hoàn tất thanh toán.
- Kết quả mong đợi: Hiển thị thông báo Thank you for your order!

### 3. Công cụ kiểm thử
- Playwright
- TypeScript
- Visual Studio Code
- Website SauceDemo

### 4. Tiêu chí đánh giá
- Các bước thực hiện đúng yêu cầu.
- Kết quả thực tế khớp kết quả mong đợi.
- Các assertion hoạt động chính xác.
- Không có lỗi trong quá trình thực thi.
