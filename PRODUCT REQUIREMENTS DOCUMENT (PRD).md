PRODUCT REQUIREMENTS DOCUMENT (PRD)
Nama Produk: DevAssist (AI-Powered Student & Developer Chatbot)
Status Dokumen: Draf
Versi: 1.0

1. Ringkasan Eksekutif (Executive Summary)
DevAssist adalah aplikasi chatbot berbasis web yang memanfaatkan model Google Gemini 2.5 Flash API. Produk ini dirancang khusus untuk mensimulasikan asisten virtual interaktif yang membantu pengguna dalam manajemen produktivitas akademis dan memberikan panduan teknis terkait pengembangan perangkat lunak.

2. Target Pengguna & Persona
Pengembangan fitur dan system instructions didasarkan pada riset kebutuhan target pengguna utama:

Demografi: Mahasiswa aktif program studi Sistem Informasi atau disiplin ilmu komputer lainnya, dengan rentang usia sekitar 20 tahun.

Kebutuhan (Needs): Membutuhkan sparring partner untuk memecahkan bug kode (seperti Java, PHP, Kotlin), penjelasan struktur database, dan alat untuk membantu merangkum materi perkuliahan secara efisien.

Pain Points: Membutuhkan solusi cepat untuk proses riset teknologi yang berjalan secara offline atau cloud-based, serta manajemen waktu di tengah jadwal kampus yang padat.

3. Ruang Lingkup & Kebutuhan Fungsional (Functional Requirements)
Fitur inti yang harus dikembangkan (MVP):

Epic 1: Antarmuka Percakapan (Frontend)

FR 1.1: Sistem harus menyediakan kolom teks (input field) dan tombol kirim (submit button) menggunakan HTML/CSS murni.

FR 1.2: Sistem harus merender pesan pengguna di sisi kanan/kiri chat bubble.

FR 1.3: Sistem harus memunculkan indikator status "Gemini is thinking..." segera setelah pengguna mengirim pesan.

FR 1.4: Sistem harus melakukan auto-scroll ke bagian bawah kotak obrolan setiap kali ada pesan baru yang masuk.

Epic 2: Integrasi Backend & API

FR 2.1: Sistem memiliki endpoint POST /api/chat yang berjalan di atas Node.js dan Express.

FR 2.2: Backend harus memproses request body berformat JSON yang berisi array riwayat obrolan (role dan text).

FR 2.3: Backend harus berkomunikasi dengan Gemini API menggunakan kredensial yang dilindungi dalam file .env.

FR 2.4: Backend mengembalikan respons dalam format JSON { "result": "<jawaban_AI>" } ke antarmuka pengguna.

Epic 3: Penanganan Kesalahan (Error Handling)

FR 3.1: Jika server gagal merespons dalam batas waktu tertentu, frontend harus mengubah status loading menjadi pesan kegagalan: "Failed to get response from server."

4. Kebutuhan Non-Fungsional (Non-Functional Requirements)
Kinerja: Respons AI harus muncul di antarmuka pengguna dalam waktu maksimal 3-5 detik setelah request dikirim (tergantung latensi jaringan).

Keamanan: API Key Google Gemini tidak boleh diekspos ke sisi frontend (Vanilla JS) dan wajib diisolasi penuh di sisi backend (Node.js).

Usability: Desain antarmuka (UI) harus responsif, bersih, dan meminimalisir distraksi untuk mempertahankan fokus pengguna terhadap teks obrolan.

5. Konfigurasi AI & System Instructions
Untuk memastikan chatbot bertindak sesuai persona yang ditentukan pada Bagian 2, parameter API Gemini diatur sebagai berikut:

Model: gemini-2.5-flash

Temperature: 0.3 (Diatur relatif rendah agar respons terkait pemrograman, struktur kode, dan teori sistem informasi tetap faktual, presisi, dan tidak berhalusinasi).

System Instruction:
"Kamu adalah asisten akademis dan mentor pemrograman senior. Tugas utamamu adalah membantu mahasiswa Sistem Informasi memahami konsep teknologi, mengevaluasi potongan kode (seperti Java, PHP, Kotlin), merancang struktur database, dan memberikan tips manajemen produktivitas. Berikan jawaban yang terstruktur, langsung pada intinya, gunakan format markdown untuk kode, dan gunakan bahasa Indonesia yang profesional namun santai."

6. Spesifikasi Teknis (Tech Stack)
Frontend: Vanilla JavaScript (ES6+), HTML5, CSS3.

Backend: Node.js (v18+), Express.js.

Modul & Dependencies: @google/genai (Google AI SDK), cors, dotenv.

Deployment (Opsional/Tahap Lanjut): Vercel (untuk Backend API) dan GitHub Pages (untuk static frontend).

7. Kriteria Penerimaan (Acceptance Criteria)
Proyek dianggap selesai dan siap untuk dikumpulkan apabila:

Repositori GitHub telah dibuat dan file statis dikecualikan (.env dan node_modules masuk ke dalam .gitignore).

Endpoint backend POST /api/chat dapat diuji dan berfungsi penuh ketika diakses menggunakan Postman.

Frontend berhasil menampilkan chat bubble input pengguna, indikator loading, dan menggantinya dengan hasil generate AI tanpa memuat ulang (reload) halaman.

Screenshot antarmuka pengguna disertakan dalam dokumentasi akhir.