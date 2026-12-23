# GitHub Pages'te Yayınlama — caannoo-bee.github.io

## 1. GitHub hesabı ve depo

`cano66` kullanıcı adı GitHub'da 2020'den beri başka birine ait, bu yüzden site `caannoo-bee` hesabında yayınlanıyor:

- Depo: **`caannoo-bee/caannoo-bee.github.io`** (herkese açık)
- Adres: **https://caannoo-bee.github.io/**. Alan adının kökünde olduğu için AdMob `app-ads.txt` dosyasını bulabilir.

## 2. Dosyaları yükle

**Kolay yol (tarayıcıdan):**
1. Depoda *Add file › Upload files* seç.
2. `cano66-site` klasörünün **içindekileri** sürükle. Klasörün kendisini değil, içini sürükle: `index.html` deponun kökünde durmalı.
3. `.nojekyll` gizli dosya olduğu için sürüklemede gelmeyebilir. *Add file › Create new file* ile `.nojekyll` adında boş bir dosya oluştur.
4. *Commit changes* düğmesine bas.

**Git ile:**

```powershell
cd "C:\Users\MONSTER\Documents\rüya-kitapcısı\Store\cano66-site"; git init; git add .; git commit -m "cano66 sitesi"; git branch -M main; git remote add origin https://github.com/caannoo-bee/caannoo-bee.github.io.git; git push -u origin main
```

## 3. Pages ayarı ve HTTPS

1. Depoda *Settings › Pages* sayfasını aç.
2. *Source* için **Deploy from a branch** seç.
3. Branch olarak **main** ve klasör olarak **/ (root)** seç, sonra *Save* de.
4. 1–2 dakika sonra site https://caannoo-bee.github.io/ adresinde açılır.
5. Aynı sayfada **Enforce HTTPS** kutusunu işaretle.

Kontrol listesi:
- https://caannoo-bee.github.io/app-ads.txt düz metin olarak açılmalı.
- https://caannoo-bee.github.io/olmayan-sayfa adresi cano66 404 sayfasını göstermeli.

## 4. app-ads.txt (reklam doğrulaması)

Dosya hazır ve AdMob satırını içeriyor:
`google.com, pub-8211588633360620, DIRECT, f08c47fec0942fa0`

Başka bir reklam ağı eklersen, o ağın verdiği satırı bu dosyaya alt satır olarak ekle.

## 5. Google Play Console'u güncelle

Her oyun için *Mağazada bulunma › Mağaza ayarları › Mağaza girişi iletişim bilgileri* bölümünü aç:
- **Web sitesi:** `https://caannoo-bee.github.io`. AdMob, app-ads.txt'yi bu alan adında arar.

Sonra *Politika › Uygulama içeriği › Gizlilik politikası* bölümünde oyunun adresini yaz:
- Rüya Kitapçısı: `https://caannoo-bee.github.io/policy.html?game=ruya-kitapcisi`
- Yıldız Avcısı: `https://caannoo-bee.github.io/policy.html?game=yildiz-avcisi`

## 6. AdMob doğrulaması

AdMob'da *Uygulamalar › uygulama › Uygulama ayarları* sayfasında **"Güncellemeleri kontrol et"** düğmesine bas. Google'ın dosyayı taraması 24 saate kadar sürebilir. Durum "Doğrulandı" olduğunda "Sınırlı reklam sunumu" uyarısı kalkar.

## 7. Arama motorları (isteğe bağlı)

Google Search Console'a `https://caannoo-bee.github.io/` adresini ekle ve sitemap olarak `sitemap.xml` gönder.
