# Brain Rot 3D Lab — v2 minimalis

Tombol ganti: **3D** / **Sound Effect** di atas.

- 3D: 12 karakter CC0 (Quaternius, Codexve) + link cari Sketchfab (hanya model Downloadable + lisensi CC).
- Sound: 1 Boing CC0 + 5 slot kosong untuk upload sendiri.
- Bukan Spongebob / Avengers / GTA — model-model itu di Sketchfab kebanyakan tidak bisa di-download atau lisensinya tidak mengizinkan dipakai ulang.

## Deploy

- Netlify: hubungkan repo `alam0xs/alam0xs` di Netlify. `netlify.toml` sudah disertakan, publish = root, tanpa build.
- GitHub Pages: Settings > Pages > Deploy from branch > main. URL: https://alam0xs.github.io/alam0xs/

## v3 — Domino sound
- Tambah Domino Wood Falling (0,5 detik, MP3 8,7 KB, upload Alam 1 Des 2026).
- File MP3 di-embed base64 di script.js supaya bisa Play + Download langsung dari website (GitHub connector menolak file biner).

## v4 — Lego Die
- Tambah Lego Die (1,09 detik, MP3 19 KB, upload Alam 1 Des 2026). Aslinya 1,65 detik, dipotong 0,56 detik hening di akhir.

## v5 — Bazooka
- Tambah Bazooka (1,67 detik, MP3 28 KB, upload Alam 2 Des 2026). Tidak dipotong — tidak ada bagian hening.

## v6 — Coin Mario Bros
- Tambah Coin Mario Bros (0,88 detik, MP3 15 KB, upload Alam 2 Des 2026). Aslinya 2,48 detik, dipotong 1,02 detik hening awal + 0,58 detik hening akhir.
- Catatan: suara koin Mario adalah milik Nintendo — beda dengan Domino/Lego/Bazooka yang generik.

## v7 — 7 sound effect baru (2 Des 2026)
- Camera Flash 0,83 dtk (14 KB, dipotong dari 2,09 dtk), Blade Slide 2,13 dtk (35 KB), Fast Ticking Clock 3,07 dtk (50 KB), Mouse Click 0,20 dtk (4 KB, dipotong dari 3,62 dtk + dikeraskan 2,5x), Notification 0,98 dtk (17 KB), Paper 0,93 dtk (16 KB), Glitch 1,87 dtk (31 KB).
- Total sound effect di website sekarang 13 (1 Muse + 12 Alam). Slot kosong habis.

## v8 — 20 sound effect baru (2 Des 2026)
- Acumalaka 2,59 dtk, Ack 5,02 dtk, Discord Notification 0,48 dtk, Bonk 0,43 dtk, Heavenly Music 10,94 dtk, Metal Pipe Falling 3,17 dtk, Mac Quack 0,32 dtk, Magic Fairy 1,63 dtk, Correct Answer Tone 0,65 dtk (WAV→MP3), Metal Pipe Clang 2,79 dtk, Maro Jump 0,86 dtk, MLG Airhorn 2,97 dtk, Money Sound 3,06 dtk, Punch 0,37 dtk, Slap 0,57 dtk, Sus Sounds 4,49 dtk, Ta-Da 1,21 dtk, Taco Bell Bong 1,91 dtk, Undertaker's Bell 3,69 dtk, Vine Boom 1,25 dtk.
- Vine Boom dikirim 2x dengan isi identik (md5 sama) — masuk 1x. Total sound effect sekarang 33.

## v9 — Kodok Acumalaka
- Tambah Kodok Acumalaka (2,82 detik, MP3 46 KB, upload Alam 2 Des 2026). Tidak dipotong — tidak ada bagian hening. Total sound effect sekarang 34.

## v10 — Kodok Acumalaka 2x & 3x
- Tambah Kodok Acumalaka 2x (1,43 detik, MP3 24 KB) dan 3x (0,95 detik, MP3 16 KB) — dibuat pakai ffmpeg atempo dari file asli. Total sound effect sekarang 36.

## v11 — Kodok Acumalaka Slowed 2x, 3x, 5x
- Tambah Slowed 2x (5,63 detik, 89 KB), Slowed 3x (8,42 detik, 133 KB), Slowed 5x (14,04 detik, 221 KB) — dibuat pakai ffmpeg atempo berantai (atempo min 0,5, jadi 3x dan 5x pakai 2-3 filter). Total sound effect sekarang 39.

## v12 — Kodok Acumalaka Slowed 4x
- Tambah Slowed 4x (11,24 detik, 177 KB) — atempo 0,5 x 0,5. Total sound effect sekarang 40.

## v13 — Slowed 4x & 5x dihapus, Slowed 2x & 3x + reverb
- Hapus Kodok Acumalaka Slowed 4x dan 5x dari website (file asli tetap tersimpan di Library).
- Slowed 2x (6,0 detik, 95 KB) dan Slowed 3x (8,8 detik, 139 KB) dibuat ulang dengan efek reverb/gema (ffmpeg aecho multi-tap). Total sound effect sekarang 38.

## v14 — Cat Sound + v13 ikut terdorong
- Tambah Cat Sound / Suara Kucing (14,17 detik, MP3 223 KB, upload Alam 2 Des 2026). Aslinya 15,98 detik, dipotong di 14,35 detik — setelah jeda hening 0,56 detik ada bunyi keras 1 detik di akhir yang terdengar seperti outro suara "don't forget to subscribe". Total sound effect sekarang 39.
- Push ini juga membawa perubahan v13 (hapus Slowed 4x/5x, reverb Slowed 2x/3x) yang push-nya sempat kedaluwarsa persetujuannya.

## v15 — Cat Sound 2
- Tambah Cat Sound 2 / Suara Kucing 2 (24,05 detik, MP3 377 KB, upload Alam 2 Des 2026). Aslinya 24,43 detik, buang 0,38 detik hening di akhir. Isinya rata dari awal sampai akhir, tidak ada outro seperti file kucing pertama. Total sound effect sekarang 40.

## v16 — Angry Birds Slingshot & Tank Firing
- Tambah Angry Birds Slingshot (1,60 detik, 27 KB — dipotong dari 4,67 detik, buang jeda hening 1,95 detik di tengah + 1,12 detik di akhir, 2 bagian bunyi digabung) dan Tank Firing (1,61 detik, 27 KB, tidak dipotong). Total sound effect sekarang 42.

## v17 — Hapus semua Kodok Acumalaka, ganti 7 bagian Kata Acumalaka
- Hapus dari website: Kodok Acumalaka, 2x, 3x, Slowed 2x + Reverb, Slowed 3x + Reverb (5 kartu). File MP3-nya tetap tersimpan di Library.
- Tambah Kata Acumalaka 1-7 (0,70 / 1,26 / 2,16 / 2,30 / 3,58 / 4,80 / 5,03 detik), dipotong dari file 24,13 detik mengikuti jeda hening alami. Total sound effect sekarang 44.

## v18 — Barrett 50 Cal (dari YouTube)
- Tambah Barrett 50 Cal Sniper (1,89 detik, MP3 31 KB) — diunduh dari YouTube https://youtu.be/DXBFpREuIVc (Sound Effects Factory, "SOUND EFFECT - Barrett 50 Cal Sniper Gun Fire Shot", channel-nya menawarkan free download). Dipotong dari 3,92 detik (buang 0,76 detik hening awal + 1,27 detik akhir). Total sound effect sekarang 45.

## v19 — Tiki (satu kata)
- Tambah Tiki (0,39 detik, MP3 7 KB) — satu kata "tiki" pertama dari lagu TIKI TIKI Sped Up (QMIIR, youtu.be/Eyfh4071XBw), dipotong dari detik 0,83-1,22. Posisi ditentukan dari lirik sinkron versi slowed (baris pertama mulai 1,28 dtk, rasio durasi slowed/sped-up 122/85) + analisis envelope RMS. Total sound effect sekarang 46.

## v20 — Tiki diperpanjang
- Tiki dipanjangkan 0,39 -> 0,85 detik (MP3 15 KB), potongan detik 0,83-1,68 — potongan pertama ternyata hanya "Tik", "ki"-nya ada di 1,25-1,65 detik. Total sound effect tetap 46.

## v21 — Tiki dipanjangkan jadi 2 detik
- Tiki dipanjangkan lagi jadi 2,00 detik (MP3 33 KB), potongan 0,83-2,83 — Alam yang potong sendiri nanti. Total sound effect tetap 46.

## v22 — Tiki diulang dari detik 0-3
- Tiki diulang: potongan 0-3 detik dari awal lagu (MP3 48 KB) — Alam yang potong sendiri nanti. Total sound effect tetap 46.

## v23 — Falling Bomb (#47)
- Falling Bomb masuk (#47): 6,17 detik, MP3 98 KB, dari YouTube youtu.be/YI6PbKl1QDA (UltimateSoundFX, royalty-free) — bunyi bom jatuh 0-3,51 detik + ledakan besar 4,29-6,95 detik; jeda hening 0,78 detik di tengah dibuang. Total sound effect 47.

## v24 — Falling Bomb tanpa dipotong
- Falling Bomb diganti versi UTUH 7,07 detik (MP3 112 KB) — siulan bom jatuh + jeda + ledakan besar, tanpa ada yang dipotong. Total sound effect tetap 47. (v23 sempat memotong jeda hening 0,78 detik di tengah.)
- Cache-bust: script.js dimuat sebagai script.js?v=24 supaya browser tidak pakai versi lama yang ke-cache.

## v25 — Urutan terbaru di atas + pencarian diperbaiki
- Daftar Sound Effect diurutkan TERBARU di atas: Falling Bomb paling atas, lalu Tiki, Barrett, Kata 7-1, dst, Boing paling bawah.
- BUG PENCARIAN DIPERBAIKI: filter pencarian ternyata hanya mencari di tab 3D (`#tab-3d .item`), jadi mengetik di tab Sound Effect tidak memfilter apa-apa — sekarang mencari di semua kartu (`.item`) di kedua tab; juga `dataset.name` yang kosong tidak lagi jadi kata "undefined" yang bisa ke-match.
- KOREKSI HITUNGAN: total sebenarnya 46 sound effect (1 dari Muse + 45 upload Alam), bukan 47 — Tiki #45, Falling Bomb #46.
- Cache-bust: script.js?v=25.

## v26 — Tom Scream Speed Up + Reverb (#47)
- Tom Scream masuk (#47): 1,85 detik, MP3 30 KB, dari YouTube youtu.be/pnH0cnJck6g ("TOM SCREAM SOUND EFFECT") — teriakan Tom 1,30-3,50 detik (buang hening awal 1,30 detik + akhir 2,70 detik), speed up 2x, lalu reverb (konvolusi, tail ~0,75 detik). Ditaruh paling atas (terbaru dulu). Total sound effect 47.

## v27 — Mi Bombo (#48)
- Mi Bombo masuk (#48): 1,05 detik, MP3 18 KB, dari YouTube youtu.be/9qlJcWiBcGM ("Mi Bombo" Sound Effect) — tanpa dipotong (tidak ada hening), volume dinaikkan x2 (peak -6,4 -> -0,8 dB). Ditaruh paling atas (terbaru dulu). Total sound effect 48.

## v28 — Mi Bombo Speed Up 2x (#49)
- Mi Bombo Speed Up 2x masuk (#49): 0,51 detik, MP3 9 KB, dari YouTube youtu.be/9qlJcWiBcGM — versi 2x dari Mi Bombo #48 (atempo 2.0, volume x2). Ditaruh paling atas (terbaru dulu). Total sound effect 49.

## v29 — Correct & Incorrect (#50-51)
- Correct masuk (#50): 1,00 detik, MP3 17 KB — bunyi benar / ding (nada 880-1120 Hz), potongan 3,55-4,55 detik dari YouTube youtu.be/jBsOdep6YqI ("Correct and Incorrect sound effect").
- Incorrect masuk (#51): 0,95 detik, MP3 16 KB — bunyi salah / buzz (nada turun 660 -> 370 Hz), potongan 7,15-8,10 detik dari video yang sama.
- Keduanya ditaruh paling atas (Correct di atas Incorrect). Total sound effect 51.

## v30 — PERBAIKAN: tab Sound Effect mati total (bug nama ganda)
- PENYEBAB: "Correct" baru (v29) memakai nama variabel yang sama dengan "Correct Answer Tone" lama (v7) — `CORRECT_B64`/`CORRECT_URL` dobel — sehingga seluruh script.js gagal dibaca browser: tab Sound Effect tidak bisa ditekan, semua tombol Play mati. Tombol `playCorrect`/`dlCorrect` juga dobel di HTML.
- PERBAIKAN: "Correct" baru diganti namanya jadi `CORRECT_DING_B64`/`CORRECT_DING_URL` dan tombolnya `playCorrectDing`/`dlCorrectDing`; "Correct Answer Tone" lama tetap. Dicek: `node --check` lolos, tidak ada lagi nama variabel atau id yang dobel. Cache-bust: script.js?v=30.

## v31 — Sound Effect saja, desain baru ringkas & minimalis
- Bagian 3D DIHAPUS total (12 kartu karakter + kotak Sketchfab + tombol tab). Situs kini hanya Sound Effect (51 efek).
- Desain baru: lebar 560px (dari 720px), daftar jadi baris ringkas — tombol Play bulat hitam 38px, nama + durasi/ukuran, tombol Download bulat. Tanpa kartu besar, tanpa tab.
- Judul jadi "Sound Effect", footer "alam0xs • 51 sound effect". Pencarian tetap jalan (mencari nama di semua kartu). script.js: kode toggle tab dihapus, semua 50 blok audio + filter dipertahankan. Cache-bust: script.js?v=31.

## v32 — PERBAIKAN: style.css kena cache lama
- Desain v31 sudah live, tapi barisnya masih tampil seperti kartu lama (tombol menumpuk vertikal) karena `style.css` tidak punya cache-bust — browser memakai CSS lama yang tersimpan. Diperbaiki: `style.css?v=32` (dan `script.js?v=32`). PELAJARAN: setiap ganti desain, cache-bust harus di CSS juga, bukan cuma di JS.

## v33 — Urutan: durasi terpendek di atas
- Atas permintaan Alam, daftar kini diurutkan berdasarkan durasi ASLI (diukur dari file audio), terpendek di atas — bukan lagi terbaru di atas. Paling atas: Mouse Click 0,20 detik; paling bawah: Cat Sound 2 (24,05 detik). Aturan baru: sound baru ditaruh sesuai durasinya, bukan di paling atas.
- Subtitle diperbarui: "diurutkan dari yang terpendek". Cache-bust: ?v=33.

## v34 — Tom Scream (asli, tanpa modifikasi) (#52)
- Tom Scream masuk (#52): 2,20 detik, MP3 36 KB — teriakan Tom yang SAMA dengan versi Speed Up + Reverb (#47), tapi kali ini TANPA speed up dan TANPA reverb, dari YouTube youtu.be/pnH0cnJck6g (potongan 1,30-3,50 detik; hanya hening awal/akhir yang dipotong supaya langsung bunyi). Ditaruh sesuai durasinya (antara Kata Acumalaka 3 dan 4). Total sound effect 52.

## v35 — Tom Scream Reverb saja (ganti Speed Up + Reverb)
- Tom Scream Speed Up + Reverb (#47) DIHAPUS dari situs atas permintaan Alam.
- Tom Scream Reverb masuk sebagai gantinya: 2,90 detik, MP3 48 KB — teriakan Tom asli + reverb konvolusi saja (TANPA speed up), dari potongan 1,30-3,50 detik + tail reverb ~0,70 detik. Ditaruh sesuai durasinya (antara Metal Pipe Clang 2,79 dan MLG Airhorn 2,97). Total tetap 52 sound effect.

## v36 — Tom Scream Speed Up 2x (tanpa efek) (#53)
- Tom Scream Speed Up 2x masuk (#53): 1,09 detik, MP3 19 KB — teriakan Tom speed up 2x saja, TANPA reverb dan TANPA efek lain, dari versi asli 2,20 detik. Ditaruh sesuai durasinya (antara Mi Bombo 1,05 dan Lego Die 1,09). Total sound effect 53.

## v37 — Terima Kasih Kerana Menonton (#54)
- Terima Kasih Kerana Menonton masuk (#54): 1,70 detik, MP3 29 KB — ucapan "Terima kasih kerana menonton", dari file Sakeding.aac upload Alam (potongan 0-1,70 detik, hening akhir dipotong, volume x2,5 peak -11 -> -3,5 dB). Ditaruh sesuai durasinya (antara Bazooka 1,67 dan Glitch 1,87). Total sound effect 54.

## v38 — Minecraft Villager (#55)
- Minecraft Villager masuk (#55): 0,50 detik, MP3 9 KB — suara villager Minecraft ("hmm") dari YouTube youtu.be/fiwRZ_j61Dc (potongan 2,10-2,60 detik; hening awal 2,11 detik dan akhir 1,52 detik dipotong, volume x4 peak -14,6 -> -3,0 dB). Ditaruh sesuai durasinya (antara Domino Wood Falling 0,49 dan Mi Bombo Speed Up 2x 0,51). Total sound effect 55.

## v39 — Sakeding: judul diubah + noise dihilangkan
- Kartu "Terima Kasih Kerana Menonton" diubah judulnya jadi "Sakeding" atas permintaan Alam (nama file aslinya).
- Audio dibersihkan dari noise: noisereduce (profil noise dari ekor hening 1,70-1,89 detik, prop 0,9) — SNR naik dari 31,5 dB ke 41,0 dB, noise ekor turun 6x lipat (rms 0,0026 -> 0,00042); volume x3,5 (peak -2,5 dB). Versi bersih 1,70 detik / 28 KB. Total tetap 55 sound effect.

## v40 — Sakeding: noise di celah antar kata dimatikan (gate)
- Sakeding dibersihkan lagi karena noise masih kedengeran di v39: noisereduce prop 1,0 + high-pass 120 Hz + noise gate (threshold buka 0,018 / tutup 0,003, attack 5 ms, release 8 ms, lantai -70 dB) + volume x3,5. Celah antar kata kini praktis hening: awal 0,0075 -> 0,0000; jeda 0,15 detik 0,0072 -> 0,0022; jeda 0,85 detik 0,0281 -> 0,0181; ekor 1,50-1,65 detik 0,0358 -> 0,0000. Suara tetap utuh (peak -1,9 dB). 1,70 detik / 28 KB. Total tetap 55 sound effect.

## v41 — Sakeding: pakai versi bersih buatan Alam
- Sakeding diganti dengan versi bersih buatan Alam sendiri pakai web (file Sakeding.mp3 upload Alam, 11 Des 11:46 WIB): noise sudah hilang total di file aslinya (celah antar kata rms 0,0002), hening awal 0,108 detik dan akhir 0,28 detik dipotong, volume x2 (peak -2,4 dB). Durasi jadi 1,42 detik / 24 KB (sebelumnya 1,70 detik / 28 KB) sehingga kartunya pindah ke urutan sesuai durasi (antara Kata Acumalaka 2 1,26 dan Angry Birds Slingshot 1,60). Total tetap 55 sound effect.

## v42 — Tom Scream: sisakan yang asli saja
- Tom Scream Speed Up 2x (#53) dan Tom Scream Reverb DIHAPUS dari situs atas permintaan Alam; yang tersisa hanya Tom Scream asli (#52, 2,20 detik / 36 KB). Total sound effect 53.

## v43 — Sakeding: pakai file terbaru dari Alam
- Sakeding diganti lagi dengan file terbaru buatan Alam sendiri (sakeding.mp3, upload 11 Des 14:51 WIB) atas permintaannya, dipakai apa adanya tanpa potong/boost/denoise (cuma di-encode ulang ke MP3 128k): 1,70 detik / 28 KB, peak -7,0 dB. Kartunya kembali ke urutan sesuai durasi (antara Bazooka 1,67 dan Glitch 1,87). Total tetap 53 sound effect.

## v44 — Banana (#56)
- Banana masuk (#56): 0,75 detik, MP3 13 KB — suara Minion bilang "banana" dari YouTube youtu.be/kDmGvZ_YyhQ "Minion Saying Banana Sound effect" (potongan 0,85-1,60 detik; hening awal 0,88 detik dan akhir 0,97 detik dipotong). Judul "Banana" sesuai permintaan Alam. Ditaruh sesuai durasinya (antara Kata Acumalaka 1 0,70 dan Camera Flash 0,83). Total sound effect 54.

## v45 — Minion 3D Character
- Bagian "3D Character" masuk di bawah daftar sound effect: karakter Minion tampil dalam penampil 3D (Google model-viewer, bisa diputar/zoom + berputar otomatis) dengan tombol Download file .glb-nya. File .glb tidak bisa di-push langsung (konektor GitHub menolak file biner, sama seperti MP3), jadi modelnya di-embed base64 di minion.js dan dimuat malas (lazy-load) saat bagian 3D mendekati layar, supaya daftar sound tetap ringan.
- Model dari file upload Alam (minion_-_character_-_rigging_0_2zf0.glb, 11,4 MB, rigged tapi tanpa animasi) dikompres jadi 1,6 MB: tekstur denim 4096 -> 512 dan tekstur mata 2048 -> 1024 (JPEG). File asli 11 MB tetap disimpan Alam di Library (minion-original.glb).
- Minion adalah karakter Illumination/Universal dari Sketchfab — risiko klaim/takedown sudah disampaikan ke Alam sebelum dipasang.

## v46 — Tab Sound Effect | 3D Models
- Permintaan Alam: Sound Effect dan 3D Models dipisah jadi dua tab seperti desain lama, dan model 3D tampil sebagai kartu ringkas (artikel) dulu — ketuk ▶ baru penampil 3D terbuka, biar rapih dan minimalis.
- Judul situs jadi "Brain Rot Lab" dengan tab pill di bawahnya; pencarian hanya tampil di tab Sound Effect.
- CATATAN: model Minion dari Sketchfab ini data rigging-nya tidak konsisten — di penampil web standar (model-viewer/three.js) sebagian besar bagian tubuh terpencar ribuan unit dari posisi seharusnya (terverifikasi hitungan skinning: mesh badan/jeans/mata utuh, 8 mesh lain terpencar). Bukan karena kompresi (file asli sama saja). Perlu model pengganti atau perbaikan manual.

## v47 — Minion Halloween menggantikan Minion rigged
- Alam mengirim model pengganti (happy_halloween_october_31_edition.glb): Minion statis 1 mesh tanpa rigging, 451 KB — terverifikasi koheren (bbox tunggal 0,94 x 1,39 x 1,12) sebelum dipasang, jadi tampil utuh di penampil web.
- Kartu di tab 3D Models kini "Minion Halloween" (451 KB), data model di halloween.js (base64). minion.js lama tidak lagi dirujuk (masih ada di repo, tidak dipakai).

## v48 — Backsound Dunia Lain #57
- Permintaan Alam: 50 detik pertama video "Backsound [Masih] Dunia lain versi ASLI lengkap, The Thing - Emporio Ensemble" (youtu.be/peVvPCX7qpw) masuk sound effect.
- Potong 0-50 detik, volume x1,7 (peak -1,8 dB), MP3 128k stereo, 50,0 detik / 782 KB — terpanjang di daftar, posisi paling bawah. Total 55 sound effect.

## v49 — 4 sound baru kiriman Alam
- Among Us Role Reveal #58 (3,45 dtk/55 KB; hening ekor 0,86 dtk dipotong, volume x2, dari 320k ke 128k), Ay Ay Ay Help Help #59 (6,75 dtk/107 KB; ekor hening dipotong, volume x4,5 karena sangat pelan), Do You Hear The Whistle #60 (9,99 dtk/157 KB; volume x1,4), Ayyy Ayyy Ayyy Scream #61 (17,27 dtk/270 KB; apa adanya). Total 59 sound effect, semua disisipkan sesuai urutan durasi.

## v50 — Siuuu (#62)
- Siuuu masuk (#62): 1,50 detik / 25 KB, dari file Siuuuu.mp3 kiriman Alam, judul "Siuuu" sesuai permintaannya. Cover gambar dibuang, volume dinaikkan +14 dB (file aslinya pelan, peak -15,3 dB jadi -1,8 dB), encode ulang MP3 128k. Ditaruh sesuai durasinya (antara Kata Acumalaka 2 1,3 dan Angry Birds Slingshot 1,6). Total 60 sound effect.

## v51 — 9 sound baru dari zip kiriman Alam
- Camera Shutter #63 (0,36 dtk/7 KB, hening awal dipotong), Yellow Undertale #64 (1,14/19 KB, hening awal dipotong), Awkward Naruto Moment #65 (1,54/25 KB, hening awal dipotong), Notification Bell #66 (1,60/26 KB, ekor hening 1,07 dtk dipotong), Level Change #67 (1,60/26 KB, volume x3,5), Bell Sound From Edits #68 (2,26/37 KB, volume x2), SpongeBob Disgusting #69 (2,60/45 KB, apa adanya), Cave Sound #70 (2,85/46 KB, ekor dipotong, volume x2,2), Clavier #71 (5,62/89 KB, apa adanya). Total 69 sound effect.
- Sound baru masuk file sounds2.js (base64 + wiring, dimuat setelah script.js) supaya script.js tidak makin besar kena batas push 413.

## v52 — hapus 11 sound, tambah 54 dari sound.zip
- Dihapus: Falling Bomb, Kata Acumalaka 2/3/5/6/7, Tiki, Metal Pipe Falling, Boing!, Blade Slide, Mi Bombo Speed Up 2x (kartu + wiring + base64 dibuang dari script.js, ukurannya menyusut).
- Ditambah 54 sound dari zip kiriman Alam 18 Des (55 file; z-uhh.mp3 identik byte dengan classic_hurt.mp3, digabung jadi Classic Hurt). Total 112 sound effect. Yang pelan volumenya dinaikkan, hening awal/ekor dipotong, sisanya apa adanya. Semua masuk sounds2.js.

## v53 — 14 sound dari YouTube Shorts (8w3ryZlzRok)
- Angry, Cheer, Amazed, Scream, Laugh, Cry, Confused, Hi, Bye, Thinking, Disgust, Shocked, Faint, Evil Laugh — dipotong per segmen hening, judul dari teks di video. Total 126 sound effect. Masuk sounds2.js.

## v54 — Patrick + Dyrroth 1-4 dari file dyrroth.m4a kiriman Alam
- 5 potongan per segmen hening. Total 131 sound effect. Masuk sounds2.js.

## v55 — Om Nom 1-9 dari YouTube (WtGjMrHTgfA, Cut the Rope Classic Om Nom Sounds)
- 9 potongan per segmen hening, tanpa label teks di video jadi dinomori. Total 140 sound effect. Masuk sounds2.js.

## v56 — Minion 1-17 dari YouTube (H_w3JecG6pI, Minions Sound Effect Compilation)
- 17 potongan per segmen hening, dinomori. Total 157 sound effect. Masuk file baru sounds3.js (sounds2.js sudah 4,52 MB, dekat batas push).

## v57 — Hapus 10 sound atas permintaan Alam
- Dihapus: Backsound Dunia Lain, Ayyy Ayyy Ayyy Scream, Minecraft Steve Damage, Minion 12, Minion 9, Roblox Congrats, Angry, Laugh, Hi, Cry (sama dengan Cry Roblox, yang dipertahankan). Total 147 sound effect.

## v58 — Spider-Man 3 Meme dari YouTube (w6o8QMBR7_A)
- 1 sound, volume dinaikkan (aslinya pelan). Total 148 sound effect. Masuk sounds3.js.

## v59 — Angry Birds Victory dari YouTube (yoI8zWA8ySo)
- 1 sound, volume dinaikkan (aslinya pelan). Total 149 sound effect. Masuk sounds3.js.

## v60 — Angry Birds Red 1-9 dari YouTube (nBj3JjYrYgU)
- 9 potongan per segmen hening, dinomori. Total 158 sound effect. Masuk sounds3.js.

## v61 — Ehsan + Ketawa dari file kiriman Alam
- 2 sound, volume dinaikkan (aslinya pelan). Total 160 sound effect. Masuk sounds3.js.
