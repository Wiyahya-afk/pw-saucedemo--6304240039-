
import { test, expect, PASSWORD } from './fixtures.js';

const users = [
  {
    username: 'standard_user',
    expectedToFail: false,
  },
  {
    username: 'problem_user',
    expectedToFail: true,
  },
];

for (const user of users) {
  test(`checkout overview dengan ${user.username}`, async ({
    page, loginPage, inventoryPage, cartPage, checkoutPage,
  }) => {
    // Problem user memang diharapkan mengalami kegagalan
    if (user.expectedToFail) {
      test.fail(true, 'Problem user digunakan untuk mendeteksi bug pada aplikasi SauceDemo');
    }

    // Login menggunakan akun yang sedang diuji
    await loginPage.goto();
    await loginPage.login(user.username, PASSWORD);

    await expect(inventoryPage.title).toHaveText('Products');

    // Urutkan harga dari termurah
    await inventoryPage.sortBy('lohi');

    // Tambahkan produk pertama
    const namaProduk = await inventoryPage.itemNames.first().textContent();
    await inventoryPage.addToCart(namaProduk);

    // Masuk ke keranjang dan checkout
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(1);

    await cartPage.checkout();

    // Isi informasi checkout dan menuju Overview
    await checkoutPage.fillInformation({
      firstName: 'Budi',
      lastName: 'Santoso',
      postalCode: '28711',
    });

    // Assertion halaman Overview
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
  });
}
