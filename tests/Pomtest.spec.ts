import { test, Page } from '@playwright/test';
import { LoginPage } from './pages/loginpage';
import { Homepage } from './pages/Homepage';
import { CartPage } from './pages/Cartpage';




test('Add item to cart after login', async ({ page }) => {
  // Login
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.login('pavanol', 'test@123');

  // Homepage
  const home = new Homepage(page);
  await home.homepage();

  // Cart
  const cart = new CartPage(page);
  await cart.addCart();
});