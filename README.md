# QR Code Generator

A polished, bilingual (English / Persian) QR code generator that runs entirely in the browser. Create QR codes for URLs and text, Wi-Fi networks, email, phone numbers, SMS messages, and vCard contacts — with live preview, custom colors and sizes, PNG download, and a local history of your recent codes.

**Live demo:** https://amirmohamadfathi.github.io/qr-code-generator/

![QR Code Generator preview](assets/screenshot.png)

## Features

- **Six content types** with proper payload formatting:
  - URL / plain text
  - Wi-Fi (SSID, password, WPA/WEP/open, hidden networks) — `WIFI:T:WPA;S:...;P:...;;`
  - Email (`mailto:` with subject and body)
  - Phone (`tel:`)
  - SMS (`SMSTO:`)
  - Contact card (vCard 3.0)
- **Live preview** that regenerates as you type or change options.
- **Style options**: size slider (128–1024 px), margin, foreground/background color pickers, and error-correction level (L/M/Q/H).
- **Byte counter** with a warning when the content exceeds the QR capacity of the selected error-correction level.
- **Download as PNG** rendered on a canvas at the chosen size and margin, **copy image** to the clipboard (where supported), and **copy the encoded content**.
- **History** of recently generated codes stored in `localStorage` — click any item to restore it, or clear the history.
- **Dark / light theme** (tokyonight-inspired) persisted in `localStorage`.
- **Full English / Persian interface** with RTL layout in Persian mode, persisted in `localStorage`.
- Responsive layout, subtle animations, and no tracking or analytics. Everything runs locally; your data never leaves the browser.

## Tech stack

- HTML5, CSS3 (custom properties, grid, RTL-aware layout)
- Vanilla JavaScript (no build step)
- [qrcodejs](https://github.com/davidshimjs/qrcodejs) via cdnjs for QR rendering

## Getting started

No build step is required. Clone the repository and open `index.html`, or serve the folder with any static server:

```bash
git clone https://github.com/Amirmohamadfathi/qr-code-generator.git
cd qr-code-generator
python3 -m http.server 8000
# open http://localhost:8000
```

## Project structure

```
qr-code-generator/
├── index.html      # App markup (tabs, forms, preview, history)
├── css/
│   └── style.css   # Tokyonight dark/light themes, RTL support
├── js/
│   └── app.js      # Payload builders, rendering, i18n, history
├── README.md
└── LICENSE
```

The payload builders in `js/app.js` (`buildWifiPayload`, `buildVcardPayload`, …) are pure functions and are exported for Node, so they can be unit-tested outside the browser.

## Author

**Amir Mohammad Fathi** — Computer Engineering student & Android developer

- GitHub: [@Amirmohamadfathi](https://github.com/Amirmohamadfathi)
- Telegram: [@amiir_fathi](https://t.me/amiir_fathi)

## License

Released under the [MIT License](LICENSE).

---

<div dir="rtl" lang="fa">

## درباره پروژه (فارسی)

**سازنده کد QR** یک برنامه تحت وب دوزبانه (انگلیسی/فارسی) است که کاملاً در مرورگر اجرا می‌شود و برای لینک و متن، شبکه وای‌فای، ایمیل، شماره تلفن، پیامک و کارت مخاطب (vCard) کد QR می‌سازد.

### امکانات

- پیش‌نمایش زنده هم‌زمان با تایپ و تغییر گزینه‌ها
- تنظیم اندازه، حاشیه، رنگ پیش‌زمینه و پس‌زمینه و سطح تصحیح خطا (L/M/Q/H)
- شمارنده بایت و هشدار هنگام طولانی‌بودن محتوا نسبت به ظرفیت کد QR
- دانلود تصویر PNG، کپی تصویر و کپی محتوای رمزگذاری‌شده
- تاریخچه کدهای اخیر با ذخیره‌سازی در حافظه مرورگر و امکان بازیابی و پاک‌کردن
- تم تیره و روشن و رابط کامل فارسی با چیدمان راست‌چین
- بدون هیچ ردیابی یا تحلیلی؛ همه‌چیز به‌صورت محلی در مرورگر شما اجرا می‌شود

### اجرای پروژه

```bash
git clone https://github.com/Amirmohamadfathi/qr-code-generator.git
cd qr-code-generator
python3 -m http.server 8000
```

سپس نشانی `http://localhost:8000` را در مرورگر باز کنید، یا نسخه آنلاین را ببینید: https://amirmohamadfathi.github.io/qr-code-generator/

### نویسنده

**امیرمحمد فتحی** — دانشجوی مهندسی کامپیوتر و توسعه‌دهنده اندروید

- گیت‌هاب: [@Amirmohamadfathi](https://github.com/Amirmohamadfathi)
- تلگرام: [@amiir_fathi](https://t.me/amiir_fathi)

این پروژه با مجوز MIT منتشر شده است.

</div>
