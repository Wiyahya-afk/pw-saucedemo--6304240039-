
# Playwright Automation Testing - SauceDemo

[![Playwright Tests](https://github.com/Wiyahya-afk/pw-saucedemo--6304240039-/actions/workflows/playwright.yml/badge.svg)](https://github.com/Wiyahya-afk/pw-saucedemo--6304240039-/actions/workflows/playwright.yml)

## Deskripsi
Project ini merupakan praktikum otomasi pengujian aplikasi SauceDemo menggunakan Playwright dan JavaScript.

Pengujian mencakup:
- Login berhasil dan gagal.
- Menambahkan dan menghapus produk dari keranjang.
- Checkout.
- Pengurutan produk berdasarkan harga dan nama.
- Pengujian menggunakan standard_user dan problem_user.
- Pengujian lintas browser: Chromium, Firefox, dan WebKit.

## Persyaratan
- Node.js
- npm
- Git

## Cara Menjalankan Test di Lokal

### 1. Clone repository
```bash
git clone https://github.com/Wiyahya-afk/pw-saucedemo--6304240039-.git
```

### 2. Masuk ke folder proyek
```bash
cd pw-saucedemo--6304240039-
```

### 3. Install dependencies
```bash
npm install
```

### 4. Install browser Playwright
```bash
npx playwright install
```

### 5. Jalankan seluruh test
```bash
npx playwright test
```

### 6. Jalankan test pada browser tertentu
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### 7. Membuka HTML Report
```bash
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── fixtures.js
│   ├── 01-login-pertama.spec.js
│   ├── login.spec.js
│   ├── checkout.spec.js
│   └── problem-user.spec.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Continuous Integration (CI)

Project ini menggunakan GitHub Actions dengan strategy matrix untuk menjalankan pengujian pada tiga browser:
- Chromium
- Firefox
- WebKit

Workflow berjalan otomatis ketika terdapat push ke branch `main` atau pull request.

Laporan pengujian disimpan sebagai artifact dengan nama berbeda untuk setiap browser.

## Repository
https://github.com/Wiyahya-afk/pw-saucedemo--6304240039-
