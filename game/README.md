# Cloudling Arcana (v5.87)

เกม RPG เก็บเลเวลสายน่ารัก เล่นได้จากไฟล์ `index.html` ไฟล์เดียว ไม่ต้องติดตั้งอะไรเพิ่ม

- เล่นออนไลน์: https://cakepp.github.io/game/
- เล่นในเครื่อง: เปิด `game/index.html` ในเบราว์เซอร์

## โครงสร้าง

- `index.html` ตัวเกมที่ build แล้ว (ทั้งโค้ดและภาพอยู่ในไฟล์เดียว)
- `src/` ชิ้นส่วนซอร์สโค้ดที่ประกอบเป็น `index.html`
  - `p1.html` โครง HTML และ CSS หลัก
  - `p0.js`, `p2.js` ... `p4*.js`, `p7*.js` โค้ดแต่ละระบบ (เควส, ดินแดน, อาวุธ, สัตว์เลี้ยง ฯลฯ)
  - `rebuild.sh` ลำดับการต่อไฟล์ในสคริปต์นี้คือวิธี build `index.html`
  - `heroart*.js`, `atlas*.py`, `mkui.py` สคริปต์และโค้ดวาดภาพ
  - `en.json` ข้อความภาษาอังกฤษ
- `art/` ไฟล์สเปกงานภาพ (`SCALE-CHART.md`) และข้อมูลภาพ (`data.js`)

## หมายเหตุการแก้ไข

`rebuild.sh` ใช้ path แบบ `/tmp/g2` ต้องปรับ path ก่อนรันบนเครื่องของคุณ
ถ้าแก้ซอร์สใน `src/` แล้วต้องประกอบ `index.html` ใหม่ก่อน commit

## ใช้ AI ช่วยพัฒนา

ดู [AI_COLLABORATION.md](AI_COLLABORATION.md) สำหรับ workflow แบ่งงานให้
Claude, GPT และ Gemini ช่วยวางแผน ลงมือแก้ และรีวิว โดยใช้ Git เป็นแหล่งข้อมูลกลาง
