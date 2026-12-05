<p align="center">
  <a href="docs/branding/rasta-overview.webp"><img src="docs/branding/rasta-overview.webp" alt="Rasta, right-to-left reading for AI agent apps on macOS. The black-and-white logo stands beside icons for automatic RTL, per-reply direction, custom typography, and guided setup."></a>
</p>

<!-- badges:start -->
[![Version](https://img.shields.io/github/v/release/amirmahdinezhad/rasta?label=version&style=flat-square)](https://github.com/amirmahdinezhad/rasta/releases/latest)
[![macOS 13.5 or later](https://img.shields.io/badge/macOS-13.5%2B-007ec6?logo=apple&style=flat-square)](#download)
[![License: MIT](https://img.shields.io/github/license/amirmahdinezhad/rasta?color=000000&style=flat-square)](LICENSE)
<!-- badges:end -->

<a id="english-documentation"></a>

Read Persian, Arabic, and mixed-direction conversations in macOS AI agent apps. Rasta adds automatic RTL, per-reply direction, and custom typography.

## Rasta in action

<p align="center">
  <a href="docs/branding/rasta-reading.webp"><img src="docs/branding/rasta-reading.webp" alt="A simulated Rasta Reading dialog for Codex with Vazir font controls, a right-aligned Persian sample and right-to-left reading enabled." width="560"></a>
</p>

<a id="download"></a>

## Install on macOS

Rasta 1.0.2 supports Apple Silicon Macs running macOS 13.5 or later. Rasta Library includes Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode, and Grok Bot.

1. Download Rasta for [Apple Silicon (M-series)](https://github.com/amirmahdinezhad/rasta/releases/download/v1.0.2/Rasta-1.0.2-darwin-arm64.dmg), or browse [GitHub Releases](https://github.com/amirmahdinezhad/rasta/releases).
2. Open the DMG and drag **Rasta.app** into **Applications**.
3. Open **Rasta → Library**, turn on the connection for your app, and choose **Launch** when preparation finishes.

Rasta uses ad-hoc signing. It has no Apple Developer ID signature or notarization. If macOS blocks the first launch of a copy you trust, remove quarantine from that app bundle and open it with these commands in Terminal.

```sh
sudo xattr -dr com.apple.quarantine "/Applications/Rasta.app"
open "/Applications/Rasta.app"
```

## Updates

Open **Settings → Rasta app updates** to check for Rasta app updates. For a connection update, open the app card in **Library** and use **Installation** to prepare the available package. Choose **Launch** when ready.

If you already have a higher-numbered Rasta version, use the DMG to install Rasta 1.0.2 manually. To replace an earlier test build or move a higher-numbered connection to 1.0.2, open its **Installation** tab in Library, choose **Install bundled Rasta 1.0.2**, then choose **Launch**.

## Remove Rasta

In **Library**, use the connection card’s trash button and confirm. This restores the original host app and removes that connection’s Rasta settings and imported fonts. To remove the manager too, quit Rasta and move **Rasta.app** to the Trash after removing your connections.

## License

Rasta uses the [MIT License](LICENSE). Vazir uses the [SIL Open Font License](bin/assets/Vazir-OFL.txt).

<a id="persian-documentation"></a>

<div dir="rtl" lang="fa">

## راهنمای فارسی

راستا خواندن متن فارسی، عربی و چندزبانه را در برنامه‌های عامل هوش مصنوعی روی مک آسان‌تر می‌کند. جهت متن خودکار تشخیص داده می‌شود و می‌توانید جهت هر پاسخ و تنظیمات فونت را تغییر دهید.

### نصب روی مک

راستا 1.0.2 روی مک‌های Apple Silicon با **macOS 13.5 یا جدیدتر** اجرا می‌شود. در Library می‌توانید به Codex،‏ T3 Code،‏ Antigravity،‏ Claude،‏ OpenCode،‏ ZCode و Grok Bot متصل شوید.

1. فایل DMG راستا را برای [Apple Silicon (سری M)](https://github.com/amirmahdinezhad/rasta/releases/download/v1.0.2/Rasta-1.0.2-darwin-arm64.dmg) دانلود کنید یا [نسخه‌های GitHub](https://github.com/amirmahdinezhad/rasta/releases) را ببینید.
2. فایل DMG را باز کنید و **Rasta.app** را به پوشهٔ **Applications** بکشید.
3. راستا را باز کنید، در **Library** اتصال برنامهٔ موردنظرتان را روشن کنید و پس از آماده‌شدن **Launch** را بزنید.

راستا از امضای محلی (ad-hoc) استفاده می‌کند و امضای Apple Developer ID یا تأیید notarization اپل را ندارد. اگر macOS جلوی اجرای اول نسخه‌ای را گرفت که به آن اعتماد دارید، با دستورهای زیر در Terminal ویژگی قرنطینه را از بستهٔ همان برنامه حذف و آن را باز کنید.

```sh
sudo xattr -dr com.apple.quarantine "/Applications/Rasta.app"
open "/Applications/Rasta.app"
```

### به‌روزرسانی

برای به‌روزرسانی خود راستا، در **Settings** بخش **Rasta app updates** را باز کنید. برای به‌روزرسانی یک اتصال، کارت آن برنامه را در **Library** باز کنید و بسته را از بخش **Installation** آماده کنید. سپس **Launch** را بزنید.

اگر نسخه‌ای با شمارهٔ بالاتر دارید، نسخهٔ 1.0.2 راستا را با DMG دستی نصب کنید. برای جایگزینی نسخهٔ آزمایشی قبلی یا برگرداندن اتصال به 1.0.2، در **Library** بخش **Installation** آن اتصال را باز کنید، **Install bundled Rasta 1.0.2** را بزنید و سپس **Launch** را انتخاب کنید.

### حذف راستا

در **Library** دکمهٔ سطل زبالهٔ کارت اتصال را بزنید و تأیید کنید. نسخهٔ اصلی برنامه بازگردانده می‌شود و تنظیمات و فونت‌های اضافه‌شدهٔ راستا برای همان برنامه حذف می‌شوند. برای حذف خود راستا، بعد از حذف اتصال‌ها از برنامه خارج شوید و **Rasta.app** را به سطل زباله منتقل کنید.

</div>
