<p align="center">
  <img src="./.github/assets/banner.webp" alt="meSheet Studio Banner" width="100%" />
</p>
<div align="center">
  <img src="./.github/assets/icon.png" alt="meSheet Studio Icon" width="84" height="84" />
  <h1>meSheet Studio</h1>
  <p><strong>Reactive Financial Modeling & High-Volume Spreadsheet Grid</strong></p>
  <p>ตารางคำนวณสเปรดชีตสูตรการเงินความเร็วสูง และประมวลผลข้อมูลใน RAM</p>
  <p>
    [![Status](https://img.shields.io/badge/Status-Preview%20Shell%20v1.0.0-f59e0b?style=for-the-badge)](https://mecrafts.vercel.app/mesheet/)
    <a href="https://mecrafts.vercel.app/mesheet/"><img src="https://img.shields.io/badge/Web%20Studio-Open%20App-6366f1?style=for-the-badge&logo=vercel&logoColor=white" alt="Web Studio" /></a>
    <a href="https://github.com/methastrategy/meCraft"><img src="https://img.shields.io/badge/Portal-methastrategy%2FmeCraft-0f172a?style=for-the-badge&logo=github" alt="Portal" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-eab308?style=for-the-badge" alt="MIT License" /></a>
  </p>
</div>

> [!NOTE]
> **Preview Shell:** Currently a UI/UX workbench built on `@mecraft/studio-shell` and `@mecraft/ui-tokens`. Standalone Windows installers are not yet published for this preview studio.

---

## 📌 Overview

Reactive spreadsheet formula engine, memory-mapped CSV/TSV/XLSX streaming, instant scrolling across 1,000,000+ rows in local device RAM.

เครื่องยนต์คำนวณสูตรสเปรดชีตแบบ Reactive, สตรีมไฟล์ CSV/TSV/XLSX ในหน่วยความจำ, เลื่อนหน้าจอ 1,000,000+ แถวลื่นไหลโดยไม่กระตุก

### ✨ Capabilities

| English | ภาษาไทย |
| :--- | :--- |
| Reactive Formula Engine (SUM, VLOOKUP, XLOOKUP, IF) | สูตรคำนวณ Reactive รองรับ SUM, VLOOKUP, XLOOKUP, IF |
| Virtualized Canvas Grid Scrolling (1,000,000+ Rows) | แสดงผลบน Canvas เสมือนจริงเลื่อนล้านแถวไม่หน่วง |
| Instant Memory-Mapped CSV & TSV Import/Export | เปิดและส่งออก CSV/TSV ขนาดมหึมาทันทีใน RAM |
| Financial Modeling, Charting & Data Validation | แบบจำลองการเงิน กราฟิก และการตรวจสอบความถูกต้อง |
| Clean-Room XLSX Parsing with Zero Cloud Dependencies | อ่านเขียน XLSX ปราศจากโมดูลภายนอกและไม่ต่อเน็ต |

- **Supported Formats:** `XLSX` · `CSV` · `TSV` · `PARQUET` · `JSON`
- **Privacy Standard:** 100% In-Device RAM Execution — zero cloud uploads, zero telemetry.
- **Source repository:** [meSheet](https://github.com/methastrategy/meSheet).

---

## 🛠️ Build & Development

This repository includes the shared workspace packages. Install dependencies from the repository root:

```bash
git clone https://github.com/methastrategy/meSheet.git
cd meSheet
npm install

# Run Web Dev Server
npm run dev

# Typecheck
npm run typecheck
```

---

## 📄 License

Licensed under the **[MIT License](LICENSE)** — Copyright (c) 2026 Metha / methastrategy.
