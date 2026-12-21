# WEB AUTOPSY

## Current Objective
Membangun website auditing engine.

## Current Progress
- [x] Express server
- [x] URL validation
- [x] Frontend fetch
- [x] Basic controller
- [x] Website fetching
- [x] HTML parsing
- [1/2] security  url 
- []toctou %dns rebinding
- []Queue yang kamu gunakan merupakan in-memory queue.

Artinya antrean disimpan dalam memori proses Node.js.

Jika server restart, pekerjaan yang belum selesai bisa hilang.

Selain itu, jika nanti kamu menjalankan beberapa instance backend, masing-masing akan mempunyai queue sendiri.

Untuk MVP satu instance, desain ini masih masuk akal.

Namun, jangan menganggapnya sebagai sistem distributed job queue.
- []testing
- [] download bcrypt, jsonwebtoken, jose, otplib, cookie-parser, express-session,BullMQ for max security system
- [ ] package tambahan untuk features axe-core,jsdom, html-validate, tldts
- [ ] clear overview analysis
- [ ] Performance analysis
- [ ] Security analysis
- [ ] Jika nanti kamu menggunakan banyak instance backend, limiter berbasis penyimpanan memori default tidak menjadi batas global bersama.

Kamu perlu mempertimbangkan shared store dan identitas pengguna yang sudah terautentikasi.
- [ ] 
- [ ] 
- [ ] 
- [ ] 

## Today's Task
Membuat fungsi untuk mengambil HTML website.

## Current Problem
Belum memahami cara menangani timeout
dan HTTP response.

## Next Action
1. Memahami AbortController.
2. Mencoba timeout pada fetch.
3. Menguji URL yang lambat merespons.
4. Mengimplementasikannya pada websiteFetcher.



