
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

// Bài 1: Đăng nhập thành công
test('TC01 - Login thanh cong', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory.html/);
});

// Bài 2: Đăng nhập với tài khoản bị khóa
test('TC02 - Login tai khoan bi khoa', async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto();
  await login.login('locked_out_user', 'secret_sauce');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// Bài 3: Thêm sản phẩm vào giỏ hàng
test('TC03 - Them san pham vao gio', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await inventory.addBackpackToCart();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await cart.goToCart();
  await expect(cart.cartItem).toBeVisible();
});

// Bài 4: Hoàn thành thanh toán
test('TC04 - Thanh toan thanh cong', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  await inventory.addBackpackToCart();
  await cart.goToCart();
  await cart.checkout();

  await checkout.fillInformation('Nguyen', 'Van A', '700000');
  await checkout.continueCheckout();
  await checkout.finishCheckout();

  await expect(checkout.completeHeader).toHaveText(
    'Thank you for your order!'
  );
});
