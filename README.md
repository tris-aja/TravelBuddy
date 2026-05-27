# Travel Buddy App - Pemrograman Mobile Pertemuan 9

Aplikasi "Travel Buddy" adalah aplikasi penjelajah destinasi wisata multi-screen yang dirancang untuk memberikan pengalaman navigasi yang intuitif dan responsif. Aplikasi ini menerapkan konsep inti **React Navigation** yang mencakup integrasi *Nested Navigation* (Tab Navigator dan Stack Navigator) serta manajemen global state untuk fitur interaktif.

## Deskripsi Aplikasi
Aplikasi ini dikembangkan sebagai pemenuhan tugas praktikum Pertemuan 9 dengan arsitektur production-level. Menggunakan basis data 8 destinasi premium di Indonesia, aplikasi ini memungkinkan pengguna berpindah halaman dengan mulus, mengirimkan data antar-screen secara dinamis via *route params*, melakukan pencarian *real-time*, serta menyimpan destinasi favorit ke dalam sistem *state*.

## Fitur yang Diimplementasikan

### ✅ Requirement Wajib (Rubrik OBE 100%)
- [x] **NavigationContainer** — Berhasil diimplementasikan sebagai root wrapper navigasi aplikasi.
- [x] **Bottom Tab Navigator** — Menyediakan 3 menu utama yang mandiri: Home, Search, dan Favorites.
- [x] **Stack Navigator di Home Tab** — Alur navigasi bersarang (*nested*) dari `HomeScreen` (List) menuju `DetailScreen` (Immersive View).
- [x] **FlatList + Destinations Data** — Menampilkan 8 data destinasi lengkap (ID, nama, lokasi, harga, deskripsi, dan gambar lokal berbasis HTTPS).
- [x] **Route Params Passing** — Mengirimkan objek destinasi secara dinamis menggunakan `navigation.navigate()`.
- [x] **Route Params Display** — `DetailScreen` berhasil mengekstrak dan merender data secara detail dari `route.params`.
- [x] **Tab Icons (@expo/vector-icons)** — Menggunakan ikon premium dari `Ionicons` dengan efek *active highlight* yang konsisten.
- [x] **Responsive Layout & Safe Area** — Layout aman dan presisi di berbagai ukuran HP, menggunakan optimasi tinggi dan padding khusus pada `customTabBar` agar tidak terpotong atau tertutup oleh tombol navigasi sistem bawaan smartphone.

### ⭐ Fitur Bonus (+5% Nilai Akhir)
- [x] **Add to Favorites Button** — Tombol interaktif berbentuk hati di halaman detail untuk menyimpan/menghapus destinasi dari daftar favorit.
- [x] **Dynamic Tab Badge Counter** — Menampilkan indikator angka (badge) jumlah destinasi yang disimpan secara *real-time* tepat di atas ikon tab Favorites.
- [x] **Real-Time Search Filter** — Fitur pencarian fungsional pada SearchTab yang menyaring daftar destinasi berdasarkan kecocokan nama secara dinamis.
- [x] **Consistent Theme & UI Style** — Menggunakan skema warna yang konsisten dengan aksen hijau (`#00b894`) sesuai instruksi lembar tugas, didukung dengan tipografi yang jelas dan berestetika modern.

## Tech Stack
- React Native + Expo Go
- React Navigation v6 (Bottom Tabs & Native Stack)
- StyleSheet (Responsive Layout)
- @expo/vector-icons (Ionicons)

## Screenshots

<div align="center">
  <table border="0">
    <!-- Baris Pertama -->
    <tr>
      <td align="center"><b>1. HomeScreen</b></td>
      <td align="center"><b>2. DetailScreen</b></td>
      <td align="center"><b>3. SearchScreen (Initial)</b></td>
    </tr>
    <tr>
      <td align="center">
        <img src="./screenshots/1_home.jpg" width="220" />
      </td>
      <td align="center">
        <img src="./screenshots/2_detail.jpg" width="220" />
      </td>
      <td align="center">
        <img src="./screenshots/3_search_initial.jpg" width="220" />
      </td>
    </tr>
    <!-- Baris Kedua -->
    <tr>
      <td align="center"><b>4. SearchScreen (Active Filter)</b></td>
      <td align="center"><b>5. Favorites (Empty State)</b></td>
      <td align="center"><b>6. Favorites (With Badge)</b></td>
    </tr>
    <tr>
      <td align="center">
        <img src="./screenshots/4_search_active.jpg" width="220" />
      </td>
      <td align="center">
        <img src="./screenshots/5_favorites_empty.jpg" width="220" />
      </td>
      <td align="center">
        <img src="./screenshots/6_favorites_badge.jpg" width="220" />
      </td>
    </tr>
  </table>
</div>

## Cara Menjalankan Secara Lokal
1. **Clone repositori ini**:
```bash
   git clone https://github.com/tris-aja/travel-buddy.git
```
2. **Masuk ke direktori project:**:
```bash
cd travel-buddy
```
3. **Install dependensi**: 
```bash
npm install
```
4. **Jalankan project**: 
```bash
npx expo start
```
5. **Scan QR Code menggunakan aplikasi Expo Go di HP fisik Anda.**

## Author
Nama : [Trisa Deanna Viona Siregar] 
NIM : [243303621264]