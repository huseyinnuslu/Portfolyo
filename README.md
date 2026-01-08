# 🚀 Kişisel Portfolyo Web Sitesi

Bu proje, **BLG331 Web Teknolojileri** dersi dönem projesi kapsamında geliştirilmiş modern bir React uygulamasıdır. Kullanıcıya projelerimi, yeteneklerimi ve özgeçmişimi sunan, dinamik ve interaktif bir arayüz sağlar.

## ✨ Özellikler

* **Responsive Tasarım:** Mobil, tablet ve masaüstü uyumlu modern arayüz.
* **Tema Desteği (Dark/Light Mode):** Kullanıcı tercihine göre değişen ve tarayıcı hafızasında (localStorage) saklanan tema yönetimi.
* **Çoklu Dil Desteği (TR/EN):** Context API ile geliştirilmiş, anlık dil değiştirme özelliği.
* **Dinamik Sayfalar:** JSON verileri üzerinden yönetilen Projeler ve Yetenekler sayfaları.
* **İletişim Formu:** Validasyon (hata kontrolü) ve gönderim simülasyonu içeren form yapısı.
* **Routing:** React Router DOM ile sayfa geçişleri.

## 🛠 Kullanılan Teknolojiler

* **Frontend:** React (Vite), JavaScript (ES6+)
* **Stil:** CSS3 (CSS Variables, Flexbox, Grid)
* **Paketler:**
    * `react-router-dom`: Sayfa yönlendirmeleri için.
    * `react-icons`: İkon kütüphanesi.

## ⚙️ Kurulum ve Çalıştırma

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Gerekli Paketleri Yükleyin:**
    Proje klasöründe terminali açın ve komutu çalıştırın:
    ```bash
    npm install
    ```

2.  **Projeyi Başlatın:**
    Yükleme tamamlandıktan sonra geliştirme sunucusunu başlatın:
    ```bash
    npm run dev
    ```

3.  **Tarayıcıda Açın:**
    Terminalde verilen linke (genellikle `http://localhost:5173`) tıklayın.

## 📂 Proje Yapısı

* `/src/components`: Tekrar kullanılabilir bileşenler (Navbar, Footer, Kartlar).
* `/src/context`: Tema ve Dil yönetimi için Context yapıları.
* `/src/pages`: Ana sayfalar (Home, About, Projects, Contact).
* `/src/data`: Proje verilerini tutan JSON dosyaları.

---
**Geliştirici:** Hüseyin USLU