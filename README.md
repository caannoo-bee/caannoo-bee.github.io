# cano66 — Oyun Yayıncısı Web Sitesi

Adres: **https://caannoo-bee.github.io/**

Bu site sade HTML, CSS ve JavaScript ile yazıldı. Sunucu, veritabanı ya da derleme adımı gerektirmez. GitHub Pages bu klasörü olduğu gibi yayınlar.

## Klasör yapısı

```
cano66-site/
├─ index.html            Ana sayfa (sinematik karşılama, öne çıkan oyunlar)
├─ games.html            Oyun kataloğu (arama, filtre, "daha fazla göster")
├─ game.html             Oyun sayfası          → game.html?id=OYUN-ID
├─ policy.html           Oyunun gizlilik sayfası → policy.html?game=OYUN-ID
├─ privacy.html          Site politikası + tüm oyun politikalarının listesi
├─ about.html            Hakkımızda
├─ contact.html          İletişim
├─ 404.html              Bulunamadı sayfası
├─ app-ads.txt           AdMob doğrulaması (pub-8211588633360620)
├─ robots.txt, sitemap.xml, site.webmanifest, .nojekyll
├─ tools/sitemap-olustur.html   games.js'ten sitemap.xml üretir
└─ assets/
   ├─ css/main.css       Tüm tasarım
   ├─ js/config.js       Site ayarları (e-posta, sosyal medya, tarih)
   ├─ js/i18n.js         Türkçe / İngilizce arayüz metinleri
   ├─ js/games.js        ★ OYUN LİSTESİ — yeni oyun için yalnız burası
   ├─ js/app.js          Sayfaları çizen kod
   └─ img/               Logo, favicon, paylaşım görseli, oyun görselleri
```

## Yeni oyun eklemek

1. Görselleri `assets/img/games/OYUN-ID/` klasörüne koy:
   - `icon.webp`: kare, en az 256 px
   - `cover.webp`: 1024×500, Play Store öne çıkan görseli
   - `shot-1.webp`, `shot-2.webp`, …: ekran görüntüleri

   Görseller kırpılmadan gösterilir; dikey ya da yatay olabilir.
2. `assets/js/games.js` dosyasının sonundaki **ŞABLON** bloğunu kopyala, `GAMES` listesine ekle ve alanları doldur.
   - `status` alanı şu değerlerden birini alır: `"live"` (yayında), `"review"` (çok yakında), `"testing"` (kapalı test) ya da `"development"` (geliştiriliyor).
   - Google Play düğmesi yalnızca `"live"` durumunda tıklanabilir olur. Mağaza bağlantısı `package` alanından kendiliğinden kurulur.
3. Gizlilik politikası için iki seçenek var:
   - **Şablon** (`mode: "template"`): `dataSafety` alanlarını Play Console'daki *Veri güvenliği* formuyla aynı şekilde doldur. Türkçe ve İngilizce politika bu bilgilerden otomatik oluşur.
   - **Özel** (`mode: "custom"`): `sections` alanına her dil için kendi metnini yaz.

   Politika hazır olunca `published: true` yap ve `updated` alanına tarihi yaz. `published: false` iken sayfada "henüz yayında değil" uyarısı görünür.
4. `tools/sitemap-olustur.html` sayfasını aç, çıkan metni `sitemap.xml` dosyasına yapıştır.
5. Değişiklikleri GitHub'a gönder.

Mimari 50 ve daha fazla oyunu kaldırır. Katalog 24'er oyun gösterir, görseller tembel yüklenir ve arama ile filtreler anında çalışır.

> **Dikkat:** Gizlilik şablonu bir başlangıç metnidir. Yayından önce oyunun gerçekte hangi SDK'ları kullandığını kontrol et. Metin, Play Console'daki Veri güvenliği yanıtlarıyla birebir uyuşmalıdır.

## Bilgisayarında denemek

```powershell
cd "C:\Users\MONSTER\Documents\rüya-kitapcısı\Store\cano66-site"; python -m http.server 8000
```

Sonra tarayıcıda http://localhost:8000 adresini aç. Dili adrese `?lang=tr` ya da `?lang=en` ekleyerek seçebilirsin.

Yayınlama adımları için **YAYINLAMA.md** dosyasına bak.
