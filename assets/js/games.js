/* =========================================================================
   cano66 — OYUN KATALOĞU
   -------------------------------------------------------------------------
   Yeni oyun eklemek için YALNIZCA bu dosyayı düzenlemen yeterli:
     1. Görselleri assets/img/games/<id>/ klasörüne koy (icon, cover, shot-1…).
     2. Aşağıdaki GAMES listesine yeni bir { … } bloğu ekle (en alttaki ŞABLON'u kopyala).
     3. tools/sitemap-olustur.html sayfasını tarayıcıda açıp sitemap.xml'i yenile (isteğe bağlı ama önerilir).

   Alanlar
   -------
   id            : Adreste görünen kısa ad (küçük harf, tire). Ör. "ruya-kitapcisi" → game.html?id=ruya-kitapcisi
   order         : Sıralama (küçük olan önce).
   featured      : true ise ana sayfada öne çıkar.
   status        : "live" (Google Play'de) | "review" (incelemede / çok yakında) | "testing" (kapalı test) | "development"
   accent        : Kartın vurgu rengi.
   title, tagline, short, description, features : { tr: …, en: … }  (description paragraflar dizisidir)
   genres        : { tr: [...], en: [...] }
   languages     : Oyunun desteklediği diller (ISO kodları).
   ageRating     : Ör. "PEGI 3 · ESRB Everyone"
   package       : Android paket adı. Google Play bağlantısı bundan otomatik oluşur.
   links         : { googlePlay: "", website: "", trailer: "" } (boşsa paket adından üretilir)
   media         : icon, cover ({tr,en} ya da tek yol), screenshots ({tr,en} ya da dizi), orientation ("landscape" | "portrait")
   contactEmail  : Oyunun destek e-postası (boşsa config.js'deki adres kullanılır).
   privacy       : Gizlilik politikası. İki yol var:
                     mode: "custom"   → sections: { tr: [...], en: [...] } ile metni kendin yazarsın.
                     mode: "template" → dataSafety alanlarından politika OTOMATİK üretilir (Play Console
                                         › Veri güvenliği formundaki cevaplarla aynı tutulmalı).
                   published: false ise sayfa "yayın öncesinde eklenecek" der ve metin gösterilmez.
                   updated: "YYYY-AA-GG"

   Metin içinde **kalın** ve [bağlantı metni](https://adres) yazımı desteklenir.
   ========================================================================= */

(function () {
  "use strict";

  // Kısa yardımcılar: görsel yollarını tek tek yazmamak için.
  const dir = (id) => "assets/img/games/" + id + "/";
  const shots = (id, n, suffix) => Array.from({ length: n }, (_, i) => dir(id) + "shot-" + (i + 1) + (suffix || "") + ".webp");

  const GAMES = [
    /* ------------------------------------------------------------------ */
    {
      id: "ruya-kitapcisi",
      order: 1,
      featured: true,
      status: "review",
      accent: "#8B5CF6",
      title: { tr: "Rüya Kitapçısı", en: "Rüya Kitapçısı" },
      tagline: { tr: "Kelime Oyunu", en: "Word Puzzle" },
      short: {
        tr: "Kelimeleri al, yerine koy, yolunu aç! Defter sayfalarında bulmaca macerası.",
        en: "Grab words, drop them in place, clear your path! A puzzle platformer on paper."
      },
      description: {
        tr: [
          "Rüya Kitapçısı'nda her seviye bir defter sayfası. Mürekkepten küçük bir kahramanla sayfada koş, zıpla, merdivenlere tırman; yolunu kapatan kelimeleri al, doğru boşluğa koy ve süre bitmeden sayfanın sonuna ulaş.",
          "Kelimeler bu oyunda hem bulmaca hem de yolun kendisi: YAY koyarsan yükseğe fırlarsın, KÖPRÜ koyarsan uçurumu geçersin, DUVAR'ı kaldırırsan yol açılır. Hangi kelimeyi nereye koyacağını düşün, hızlı ol, üç yıldızı kap!",
          "Oyun ücretsizdir; isteğe bağlı ödüllü reklamlar ve bölüm aralarında seyrek kısa reklamlar içerir. Oyunun tamamı satın alma yapmadan oynanabilir; gerçek parayla şansa bağlı hiçbir şey satılmaz."
        ],
        en: [
          "In Rüya Kitapçısı every level is a notebook page. Run, jump and climb as Inky, a little ink hero; pick up the words that block your way, drop them into the right gap and reach the end of the page before time runs out.",
          "Words are both the puzzle and the path: place SPRING to bounce high, place BRIDGE to cross a gap, move a WALL to open the way. Think, move fast, earn three stars!",
          "The game is free to play, with optional rewarded ads and occasional short ads between levels. The whole game can be played without buying anything; nothing random is sold for real money."
        ]
      },
      features: {
        tr: [
          "Hikâye modu: 12 bölüm, 360 sayfa; her bölüm kuralları değiştirir",
          "Her bölüm sonunda temalı bir Silgi boss'uyla dövüş",
          "Sonsuz mod ve her gün herkese aynı Günün Sayfası",
          "24 başarım, gizli şiir ve kahraman giydirme",
          "Boss dövüşlerine özel, öfkelendikçe değişen müzikler",
          "İnternetsiz oynanır; Türkçe ve İngilizce"
        ],
        en: [
          "Story mode: 12 chapters, 360 pages; every chapter changes the rules",
          "A themed Eraser boss fight at the end of every chapter",
          "Endless mode and a Daily Page that's the same for everyone",
          "24 achievements, a hidden poem and hero dress-up",
          "Boss music that gets angrier when the boss does",
          "Plays offline; English and Turkish"
        ]
      },
      genres: { tr: ["Kelime", "Bulmaca", "Platform"], en: ["Word", "Puzzle", "Platformer"] },
      languages: ["tr", "en"],
      ageRating: "PEGI 3 · ESRB Everyone",
      platforms: ["Android"],
      package: "com.ruyakitapcisi.oyun",
      links: { googlePlay: "" },
      media: {
        icon: dir("ruya-kitapcisi") + "icon.webp",
        cover: { tr: dir("ruya-kitapcisi") + "cover-tr.webp", en: dir("ruya-kitapcisi") + "cover.webp" },
        screenshots: { tr: shots("ruya-kitapcisi", 5, "-tr"), en: shots("ruya-kitapcisi", 5) },
        orientation: "landscape"
      },
      contactEmail: "caannoo666@gmail.com",
      privacy: {
        mode: "custom",
        published: true,
        updated: "2026-12-24",
        sections: {
          tr: [
            { h: "1. Kim geliştiriyor", p: ["Rüya Kitapçısı, cano66 tarafından geliştirilmiştir. İletişim: caannoo666@gmail.com"] },
            { h: "2. Oyunun kendisi hangi verileri toplar", p: ["Oyun senden gerçek adını, e-postanı, telefon numaranı, konumunu, rehberini ya da fotoğraflarını istemez. Oyunun ilerlemesi (sayfalar, yıldızlar, Mürekkep Damlası, görünüm, ayarlar) cihazının kendi belleğinde saklanır ve geliştiriciye gönderilmez. Telefonunda Google yedeklemesi açıksa Android, ilerlemenin ve satın alma kayıtlarının bir kopyasını senin Google hesabına yedekleyebilir; böylece oyunu yeniden kurduğunda ya da telefon değiştirdiğinde ilerlemen geri gelebilir. Geliştirici bu yedeğe erişemez. Karakterine verdiğin isim ve önceki sürümlerde girdiysen doğum tarihin yedeğe girmez. Yedeklemeyi telefonunun ayarlarından kapatabilirsin. Geliştiricinin görebildiği tek oyun verisi, isteğe bağlı sıralama skorlarıdır (3. bölüm)."] },
            { h: "3. Sıralama (Google Play Oyunlar)", p: ["Sıralama isteğe bağlıdır ve Google Play Oyunlar hizmetiyle çalışır. Telefonunda Play Oyunlar oturumun açıksa oyun Google'a iki skor gönderir: toplam yıldız sayın ve Sonsuz moddaki en iyi skorun. Oturumun açık değilse skor gönderilmez.", "Sıralamada Play Oyunlar'daki adın, profil resmin ve skorların diğer oyunculara görünebilir. Kimlerin görebileceğini Play Oyunlar profilinin gizlilik ayarları belirler. Karakterine oyunda verdiğin isim gönderilmez, yalnızca cihazında kalır. Skorlar Google'ın sunucularında saklanır; geliştiricinin ayrı bir sunucusu yoktur. Google bu verileri kendi gizlilik politikasına göre işler: [policies.google.com/privacy](https://policies.google.com/privacy)"] },
            { h3: "Verilerini silme", p: ["Rüya Kitapçısı sıralama verilerini iki yolla sildirebilirsin:"], ul: [
              "**Kendin:** [play.google.com/games/profile](https://play.google.com/games/profile) adresinde Verileriniz bölümünü aç; oradan yalnızca bu oyunun verilerini ya da Play Oyunlar profilinin tamamını silebilirsin.",
              "**Yardım için:** caannoo666@gmail.com adresine yaz."
            ], after: ["Silinen veriler: bu oyunun Google Play Oyunlar'daki skorları (toplam yıldız ve Sonsuz mod). Geliştirici bunların ayrı bir kopyasını saklamaz. Cihazındaki ilerleme bu işlemle silinmez (8. bölüm)."] },
            { h: "4. Reklamlar (Google AdMob)", p: [
              "Oyun ücretsizdir ve reklamlarla desteklenir. Reklamları **Google AdMob** gösterir. Reklam gösterebilmek için Google cihazından şunları toplayabilir ve işleyebilir: reklam kimliği (Android Advertising ID), IP adresinden çıkarılan yaklaşık konum (ülke/şehir düzeyi), cihaz modeli, işletim sistemi sürümü, dil, reklam etkileşimleri (gösterim, tıklama), hata ve performans bilgileri. Bunlar reklam göstermek, ölçmek ve dolandırıcılığı önlemek için kullanılır. Ayrıntı: [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites)",
              "Reklamların çoğu senin isteğinle açılır (ör. \"Reklam izle, +1 can\"); bölümler arasında seyrek kısa reklamlar da çıkabilir. Oyun yaşını sormaz; bu yüzden yalnızca genel izleyiciye uygun (G) ve kişiselleştirilmemiş reklamlar istenir. Önceki sürümlerde yaşını girmiş oyuncularda içerik seviyesi o yaşa göre kalır (16-17: PG, 18 ve üstü: T) ve 16 yaş ve üstünde kişiselleştirilmiş reklam gösterilebilir. Yetişkinlere yönelik (MA) reklam hiç gösterilmez.",
              "**Seçimlerin:** Avrupa Ekonomik Alanı ve İngiltere'de gerektiğinde reklam izni sorulur; sorulduysa bu tercihi Ayarlar › \"Reklam izinleri\" düğmesinden değiştirebilirsin. Her yerde Android ayarlarından (Google › Reklamlar) reklam kimliğini silebilir ya da kişiselleştirilmiş reklamları kapatabilirsin."
            ] },
            { h: "5. Uygulama içi satın almalar", p: ["Oyun isteğe bağlı uygulama içi satın almalar içerir. Ödemeler tamamen Google Play tarafından işlenir; kart ya da ödeme bilgilerin bize ulaşmaz. Satın aldığın ürünlerin kaydı cihazında, Google Play hesabında ve açıksa telefonunun Google yedeğinde tutulur. Parayla şansa bağlı ödül satılmaz; her paketin içeriği satın almadan önce yazılıdır."] },
            { h: "6. Çocuklar ve yaş", p: ["Oyun 13 yaş ve üstü içindir; 13 yaşından küçüklere yönelik değildir ve onlardan bilerek veri toplamayız. Oyun doğum tarihini ya da yaşını sormaz. Yaşını bilmediğimiz için reklam istekleri \"rıza yaşının altında\" olarak işaretlenir: kişiselleştirilmiş reklam gösterilmez. Önceki sürümlerde doğum ayını ve yılını girdiysen bu bilgi yalnızca cihazında saklanır, hiçbir yere gönderilmez ve reklam seviyesini belirlemek için kullanılır (4. bölüm); 13 yaşından küçük olduğunu belirtmiş kullanıcılara oyun kapalı kalır. Bir çocuğun bilgisinin toplandığını düşünüyorsan caannoo666@gmail.com adresine yaz."] },
            { h: "7. Titreşim ve bildirimler", p: [
              "Oyun dokunmaları hissettirmek için titreşimi kullanır; Ayarlar'dan kapatılabilir.",
              "Bildirimler isteğe bağlıdır ve varsayılan olarak kapalıdır. Ayarlar'dan açarsan oyun, canların dolduğunda ve iki gün oynamadığında telefonunda bir hatırlatma gösterir. Bu hatırlatmalar yalnızca telefonunda kurulur; hiçbir sunucuya veri gönderilmez."
            ] },
            { h: "8. Haklarınız", p: ["Cihazdaki ilerlemeyi silmek için oyunu kaldırman ya da Ayarlar › \"İlerlemeyi sıfırla\" seçeneğini kullanman yeterlidir. Oyunu kaldırmak Google hesabındaki yedeği hemen silmeyebilir; yedeği telefonunun Google yedekleme ayarlarından silebilirsin. Google Play Oyunlar'daki sıralama skorların için 3. bölüme bak. Google'ın topladığı reklam verileri için Google hesabının ve cihazının reklam ayarlarını kullanabilirsin."] },
            { h: "9. Değişiklikler", p: ["Bu politika değişirse güncellenir ve tarihi değiştirilir."] }
          ],
          en: [
            { h: "1. Developer", p: ["Rüya Kitapçısı is developed by cano66. Contact: caannoo666@gmail.com"] },
            { h: "2. Data the game itself collects", p: ["The game does not ask for your real name, email, phone number, location, contacts or photos. Game progress (pages, stars, Ink Drops, looks, settings) is stored on your device and is never sent to the developer. If Google backup is turned on for your phone, Android may back up a copy of your progress and purchase records to your own Google account, so your progress can return when you reinstall the game or change phones. The developer cannot access this backup. The name you give your character and, if you entered it in an earlier version, your date of birth are not included. You can turn backup off in your phone settings. The only game data the developer can see is your optional leaderboard scores (section 3)."] },
            { h: "3. Leaderboards (Google Play Games)", p: ["Leaderboards are optional and run on Google Play Games. If you are signed in to Play Games on your phone, the game sends two scores to Google: your total star count and your best Endless mode score. If you are not signed in, no score is sent.", "Your Play Games name, profile picture and scores may be visible to other players on the leaderboards. Your Play Games profile privacy settings decide who can see them. The name you give your character in the game is not sent; it stays on your device. Scores are stored on Google's servers; the developer has no separate server. Google processes this data under its own privacy policy: [policies.google.com/privacy](https://policies.google.com/privacy)"] },
            { h3: "Deleting your data", p: ["You can have your Rüya Kitapçısı leaderboard data deleted in two ways:"], ul: [
              "**Yourself:** open Your Data at [play.google.com/games/profile](https://play.google.com/games/profile); there you can delete only this game's data or your whole Play Games profile.",
              "**For help:** write to caannoo666@gmail.com."
            ], after: ["Deleted data: this game's scores in Google Play Games (total stars and Endless mode). The developer keeps no separate copy. Your on-device progress is not deleted by this (section 8)."] },
            { h: "4. Advertising (Google AdMob)", p: [
              "The game is free and supported by ads served by **Google AdMob**. To serve ads, Google may collect and process your device's advertising ID, approximate location derived from your IP address (country/city level), device model, OS version, language, ad interactions (impressions, clicks), and crash and performance data. This is used to show and measure ads and to prevent fraud. Details: [policies.google.com/technologies/partner-sites](https://policies.google.com/technologies/partner-sites)",
              "Most ads are opened by your choice (e.g. \"Watch an ad, +1 life\"); short ads may occasionally appear between levels. The game does not ask your age, so it only requests general-audience (G), non-personalized ads. For players who entered their age in an earlier version, the content level still follows that age (16-17: PG, 18 and up: T), and personalized ads may be shown at 16 and up. Mature (MA) ads are never shown.",
              "**Your choices:** in the EEA and UK you are asked for ad consent where required; if you were asked, you can change your choice any time in Settings › \"Ad Privacy\". Everywhere, you can reset or delete your advertising ID or opt out of personalized ads in Android settings (Google › Ads)."
            ] },
            { h: "5. In-app purchases", p: ["The game offers optional in-app purchases. Payments are processed entirely by Google Play; we never receive your card or payment details. Records of your purchases are kept on your device, in your Google Play account and, if turned on, in your phone's Google backup. No randomized items are sold for money; the contents of every pack are shown before purchase."] },
            { h: "6. Children and age", p: ["The game is intended for ages 13 and up; it is not directed to children under 13 and we do not knowingly collect data from them. The game does not ask your date of birth or age. Because we don't know your age, ad requests are tagged as \"under the age of consent\": personalized ads are not shown. If you entered your birth month and year in an earlier version, that information stays only on your device, is never sent anywhere and is used only to set the ad content level (section 4); the game stays closed for users who stated they are under 13. If you believe a child's information has been collected, write to caannoo666@gmail.com."] },
            { h: "7. Vibration and notifications", p: [
              "The game uses vibration for touch feedback; you can turn it off in Settings.",
              "Notifications are optional and off by default. If you turn them on in Settings, the game shows a reminder on your phone when your lives are full and when you haven't played for two days. These reminders are scheduled only on your phone; no data is sent to any server."
            ] },
            { h: "8. Your rights", p: ["Uninstall the game or use Settings › \"Reset Progress\" to delete on-device progress. Uninstalling may not immediately remove the backup in your Google account; you can delete it in your phone's Google backup settings. For your leaderboard scores in Google Play Games, see section 3. For advertising data, use your Google account and device ad settings."] },
            { h: "9. Changes", p: ["If this policy changes, it will be updated and its date changed."] }
          ]
        }
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "yildiz-avcisi",
      order: 2,
      featured: true,
      status: "testing",
      accent: "#19D3FF",
      title: { tr: "Yıldız Avcısı", en: "Yıldız Avcısı" },
      tagline: { tr: "Uzay Koşusu", en: "Space Runner" },
      short: {
        tr: "Neon uzay yolunda kay, yıldızları topla, bossları yen ve efsane gemileri aç!",
        en: "Dodge across a neon space road, collect stars, beat bosses, unlock legend ships!"
      },
      description: {
        tr: [
          "Neon ışıklı bir uzay yolunda son hızla uç! Meteorların, mayınların ve lazerlerin arasından süzül, yıldızları topla, kombonu büyüt ve rekorunu kır.",
          "Ekranı sağa sola kaydır, gerisini geminin hızı halletsin. Öğrenmesi saniyeler, ustalaşması haftalar sürer. Her engel dalgasında mutlaka bir geçiş yolu vardır; ödüllü reklamlar her zaman isteğe bağlıdır."
        ],
        en: [
          "Fly at full speed down a neon-lit space road! Weave between meteors, mines and lasers, collect stars, grow your combo and break your record.",
          "Swipe left and right and let your ship's speed do the rest. Seconds to learn, weeks to master. Every obstacle wave always has a way through, and rewarded ads are always optional."
        ]
      },
      features: {
        tr: [
          "Tek parmakla oynanış",
          "Dört farklı bölgede dev boss savaşları",
          "Her birinin özel gücü olan 10 gemi, 5 seviye yükseltme",
          "13 kaplama, hareketli ışıklı efsane kaplamalar",
          "Günün Parkuru, haftalık etkinlikler, günlük görevler",
          "5 dil: Türkçe, English, Español, Português, Deutsch"
        ],
        en: [
          "One-finger controls",
          "Giant boss battles across four regions",
          "10 ships, each with a special power and 5 upgrade levels",
          "13 skins, including animated legendary ones",
          "Daily Run, weekly events and daily missions",
          "5 languages: Turkish, English, Spanish, Portuguese, German"
        ]
      },
      genres: { tr: ["Arcade", "Sonsuz koşu", "Uzay"], en: ["Arcade", "Endless runner", "Space"] },
      languages: ["tr", "en", "es", "pt", "de"],
      ageRating: "",
      platforms: ["Android"],
      package: "com.yildizavcisi.game",
      links: { googlePlay: "" },
      media: {
        icon: dir("yildiz-avcisi") + "icon.webp",
        cover: dir("yildiz-avcisi") + "cover.webp",
        screenshots: shots("yildiz-avcisi", 5),
        orientation: "portrait"
      },
      contactEmail: "caannoo666@gmail.com",
      privacy: {
        mode: "custom",
        published: true,
        updated: "2026-12-05",
        sections: {
          tr: [
            { p: ["Bu politika, cano66 tarafından yayınlanan Yıldız Avcısı mobil oyununun (\"Oyun\") hangi verileri nasıl kullandığını açıklar."] },
            { h: "1. Bizim topladığımız veriler", p: ["Oyunun kendi sunucusu yoktur. Adınızı, e-posta adresinizi, konumunuzu, rehberinizi ya da fotoğraflarınızı toplamayız. İlerlemeniz (yıldızlar, gemiler, ayarlar, rekorlar) yalnızca telefonunuzda saklanır."] },
            { h: "2. Üçüncü taraf hizmetler", ul: [
              "**Google AdMob (reklamlar):** Reklam göstermek, reklamları ölçmek ve kötüye kullanımı önlemek için reklam kimliği, IP adresi, cihaz ve uygulama bilgileri ile reklam etkileşimleri gibi verileri toplayabilir. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de oyun açılışta Google'ın izin formunu gösterir; seçiminizi Ayarlar › Reklam Gizlilik Seçenekleri'nden değiştirebilirsiniz. \"Reklamsız Oyun\" satın alınırsa geçiş reklamları gösterilmez. Ayrıntılar: [Google'ın verileri nasıl kullandığı](https://policies.google.com/technologies/partner-sites).",
              "**Google Play Faturalandırma (satın almalar):** Ödemeler tamamen Google Play tarafından işlenir. Kart veya ödeme bilgilerinizi görmeyiz; oyun yalnızca hangi ürünün satın alındığını öğrenir.",
              "**Google Play Oyunlar (isteğe bağlı bulut kaydı ve skor tabloları):** Bu özelliği açarsanız ilerlemeniz Google hesabınıza bağlı Google Play Oyunlar kayıt alanında saklanır. Puanlarınız ise oyuncu adınızla birlikte skor tablolarında gösterilir."
            ], after: ["Bu hizmetler kendi gizlilik politikalarına tabidir: [Google Gizlilik Politikası](https://policies.google.com/privacy)."] },
            { h: "3. Çocuklar", p: ["Oyun 13 yaş altındaki çocuklara yönelik değildir. 13 yaş altındaki çocuklardan bilerek kişisel veri toplamayız."] },
            { h: "4. Verilerinizi silme", p: ["Oyunu kaldırdığınızda telefondaki tüm oyun verileri silinir. Bulut kaydını Google Play Oyunlar uygulamasından ya da Google hesabınızın veri ayarlarından silebilirsiniz. Reklam kimliğinizi telefonunuzun ayarlarından sıfırlayabilir veya silebilirsiniz."] },
            { h: "5. Değişiklikler ve iletişim", p: ["Bu politika değişirse bu sayfa güncellenir. Sorularınız için: caannoo666@gmail.com"] }
          ],
          en: [
            { p: ["This policy explains what data the Yıldız Avcısı (Star Hunter) mobile game (\"the Game\"), published by cano66, uses and how."] },
            { h: "1. Data we collect", p: ["The Game has no server of its own. We do not collect your name, email address, location, contacts or photos. Your progress (stars, ships, settings, high scores) is stored only on your phone."] },
            { h: "2. Third-party services", ul: [
              "**Google AdMob (ads):** may collect the advertising ID, IP address, device and app information and ad interactions to show and measure ads and prevent fraud. In the EEA, the UK and Switzerland the Game shows Google's consent form at launch; you can change your choice under Settings › Ad Privacy Options. If \"No Ads\" is purchased, interstitial ads are not shown. Details: [How Google uses data](https://policies.google.com/technologies/partner-sites).",
              "**Google Play Billing (purchases):** payments are processed entirely by Google Play. We never see your card or payment details; the Game only learns which product was bought.",
              "**Google Play Games (optional cloud save and leaderboards):** if you turn this on, your progress is stored in Google Play Games saved games linked to your Google account, and your scores are shown on leaderboards with your player name."
            ], after: ["These services follow their own policies: [Google Privacy Policy](https://policies.google.com/privacy)."] },
            { h: "3. Children", p: ["The Game is not directed to children under 13. We do not knowingly collect personal data from children under 13."] },
            { h: "4. Deleting your data", p: ["Uninstalling the Game deletes all game data on your phone. You can delete the cloud save from the Google Play Games app or your Google account data settings. You can reset or delete your advertising ID in your phone's settings."] },
            { h: "5. Changes and contact", p: ["If this policy changes, this page will be updated. Questions: caannoo666@gmail.com"] }
          ]
        }
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "glaze-and-serve",
      order: 3,
      featured: true,
      status: "review",
      accent: "#F2709C",
      title: { tr: "Glaze & Serve", en: "Glaze & Serve" },
      tagline: { tr: "Donut Sıralama", en: "Donut Sort" },
      short: {
        tr: "Donutları sırala, kutula ve sevimli hayvan müşterilere sun. İnternetsiz oyna.",
        en: "Sort donuts, box the stacks and serve cute animal guests. Plays offline."
      },
      description: {
        tr: [
          "Kendi donut dükkânına hoş geldin! Bir yığına dokun, aynı lezzetin üstüne taşı ve dört aynı donutu bir araya getir. Dolan kutu, onu sipariş eden müşteriye gider. Tezgâhı izle, çünkü sıra önemli.",
          "Süre sayacı, can sınırı ve zorunlu reklam yok. Bölümleri geçtikçe para kazanır, dükkânını adım adım döşersin. Takıldığında geri al, ipucu ve ek çubuk yardımına koşar.",
          "Satın alımlar isteğe bağlıdır ve her bölüm onlar olmadan da çözülebilir."
        ],
        en: [
          "Welcome to your own little donut bakery! Tap a stack, move it to a matching flavor and line up four of a kind. The finished box goes to the guest who ordered it. Watch the counter, because the order you finish stacks in matters.",
          "There is no timer, no life limit and no forced ads. Earn coins as you clear levels and furnish your bakery piece by piece. When you get stuck, undo, hint and an extra peg are there to help.",
          "Purchases are optional, and every level can be solved without them."
        ]
      },
      features: {
        tr: [
          "Çözülebilirliği denetlenmiş 500 bölüm, sonrasında sonsuz oyun",
          "Kendi siparişleri olan altı hayvan müşteri",
          "Gizemli donutlar ve kapalı çubuklar",
          "Dükkânını döşemek için dokuz eşya",
          "Süre yok, can yok, zorunlu reklam yok",
          "İnternetsiz oynanır, telefon ve tablete uyar",
          "3 dil: Türkçe, English, Español"
        ],
        en: [
          "500 solver-checked levels, then endless play",
          "Six animal guests with their own orders",
          "Mystery donuts and covered pegs",
          "Nine pieces of furniture for your bakery",
          "No timer, no lives, no forced ads",
          "Plays offline, on phone and tablet",
          "3 languages: English, Spanish, Turkish"
        ]
      },
      genres: { tr: ["Bulmaca", "Sıralama", "Rahatlatıcı"], en: ["Puzzle", "Sorting", "Casual"] },
      languages: ["en", "es", "tr"],
      ageRating: "",
      platforms: ["Android"],
      package: "com.glazeandserve.donutsort",
      links: { googlePlay: "" },
      media: {
        icon: dir("glaze-and-serve") + "icon.webp",
        cover: dir("glaze-and-serve") + "cover.webp",
        screenshots: shots("glaze-and-serve", 5),
        orientation: "portrait"
      },
      contactEmail: "",
      privacy: {
        mode: "custom",
        published: true,
        updated: "2026-12-27",
        sections: {
          tr: [
            { p: ["Bu politika, cano66 tarafından yayınlanan **Glaze & Serve: Donut Sort** mobil oyununun (\"Oyun\") hangi verileri nasıl kullandığını açıklar."] },
            { h: "1. Bizim topladığımız veriler", p: ["Oyunun kendi sunucusu, kullanıcı hesabı ve ayrı bir analiz aracı yoktur, bize kişisel veri gönderilmez. İsteğe bağlı reklamlar için Google AdMob'un işlediği veriler 4. bölümde anlatılır. Adınızı, e-posta adresinizi, konumunuzu, rehberinizi ya da fotoğraflarınızı istemeyiz."] },
            { h: "2. Telefonunuzda saklananlar", p: ["Bölümünüz, paralarınız, dükkân eşyalarınız ve ayarlarınız yalnızca telefonunuzda saklanır. Telefonunuzda Google yedeklemesi açıksa Android bu kaydın bir kopyasını kendi Google hesabınızda tutabilir. Bu kopyaya biz erişemeyiz."] },
            { h: "3. Satın almalar", p: ["**Google Play Faturalandırma:** İsteğe bağlı satın almalar tamamen Google Play tarafından işlenir. Kart veya ödeme bilgilerinizi görmeyiz. Oyun, hangi ürünün satın alındığını öğrenir ve her satın almayı bir kez teslim edebilmek için Google Play'in verdiği satın alma kodunu telefonunuzda tutar. Google'ın kendi politikası geçerlidir: [Google Gizlilik Politikası](https://policies.google.com/privacy)."] },
            { h: "4. İsteğe bağlı reklamlar (Google AdMob)", p: [
              "1.2.0 sürümünden itibaren Oyun'da ödüllü reklamlar vardır. Reklam yalnızca siz \"Reklam izle\" düğmesine bastığınızda açılır, bölüm aralarında kendiliğinden reklam çıkmaz. İzlemeden de her bölüm oynanabilir.",
              "Reklamları **Google AdMob** gösterir. Google reklam göstermek, ölçmek ve kötüye kullanımı önlemek için şunları toplayabilir ve işleyebilir: reklam kimliği ve benzeri cihaz kimlikleri, IP adresi ve bundan çıkarılan yaklaşık konum, cihaz ve uygulama bilgileri, reklam ve uygulama etkileşimleri, performans ve hata bilgileri. Reklamı önceden hazırlamak için bu veriler, düğmeye basmadan önce de işlenebilir. Ayrıntılar: [Google'ın verileri nasıl kullandığı](https://policies.google.com/technologies/partner-sites).",
              "Oyun yaşınızı sormaz. Bu yüzden yalnızca genel izleyiciye uygun (G) ve kişiselleştirilmemiş reklamlar ister.",
              "**Seçimleriniz:** Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de Google'ın izin formu gösterilir. Seçiminizi Ayarlar › Gizlilik › Reklam tercihleri düğmesinden değiştirebilirsiniz. Her yerde Android ayarlarından (Google › Reklamlar) reklam kimliğinizi sıfırlayabilir veya silebilirsiniz."
            ] },
            { h: "5. İzinler", p: ["Titreşim izni dokunma geri bildirimi için kullanılır. İnternet ve ağ durumu izinleri reklamlar ve Google Play satın almaları için, faturalandırma izni satın almalar için, reklam kimliği izinleri AdMob için kullanılır. Oyun internetsiz de oynanır."] },
            { h: "6. Çocuklar", p: ["Oyun 13 yaş altındaki çocuklara yönelik değildir. 13 yaş altındaki çocuklardan bilerek kişisel veri toplamayız."] },
            { h: "7. Verilerinizi silme", p: ["Oyunu kaldırdığınızda telefondaki oyun verileri silinir. Google yedeğini Google hesabınızın yedekleme ayarlarından silebilirsiniz. Elimizde size ait veri olmadığı için bize ayrıca bir silme talebi göndermeniz gerekmez. AdMob'un işlediği veriler için Google'ın gizlilik politikası geçerlidir."] },
            { h: "8. Değişiklikler ve iletişim", p: ["Bu politika değişirse bu sayfa ve üstündeki tarih güncellenir. Sorularınız için: caannoo666@gmail.com"] }
          ],
          en: [
            { p: ["This policy explains what data the **Glaze & Serve: Donut Sort** mobile game (\"the Game\"), published by cano66, uses and how."] },
            { h: "1. Data we collect", p: ["The Game has no server of its own, no user accounts and no separate analytics tool, and no personal data is sent to us. Section 4 explains what Google AdMob processes for the optional ads. We do not ask for your name, email address, location, contacts or photos."] },
            { h: "2. What is stored on your phone", p: ["Your level, coins, bakery furniture and settings are stored only on your phone. If Google backup is turned on, Android may keep a copy of this save in your own Google account. We cannot access that copy."] },
            { h: "3. Purchases", p: ["**Google Play Billing:** optional purchases are processed entirely by Google Play. We never see your card or payment details. The Game learns which product was bought and keeps the purchase token from Google Play on your phone so that each purchase is delivered once. Google's own policy applies: [Google Privacy Policy](https://policies.google.com/privacy)."] },
            { h: "4. Optional ads (Google AdMob)", p: [
              "From version 1.2.0 the Game offers rewarded ads. An ad opens only when you tap a \"Watch ad\" button; no ad appears on its own between levels. Every level can be played without watching any.",
              "Ads are served by **Google AdMob**. To show and measure ads and to prevent abuse, Google may collect and process: your advertising ID and similar device identifiers, your IP address and the approximate location derived from it, device and app information, ad and app interactions, and performance and crash information. Because an ad is prepared in advance, this data may be processed before you tap the button. Details: [How Google uses data](https://policies.google.com/technologies/partner-sites).",
              "The Game does not ask your age, so it only requests general-audience (G), non-personalized ads.",
              "**Your choices:** in the EEA, the UK and Switzerland you are shown Google's consent form. You can change your choice under Settings › Privacy › Ad choices. Everywhere, you can reset or delete your advertising ID in Android settings (Google › Ads)."
            ] },
            { h: "5. Permissions", p: ["The vibration permission is used for touch feedback. The internet and network state permissions are used for ads and Google Play purchases, the billing permission for purchases, and the advertising ID permissions for AdMob. The Game can be played offline."] },
            { h: "6. Children", p: ["The Game is not directed to children under 13. We do not knowingly collect personal data from children under 13."] },
            { h: "7. Deleting your data", p: ["Uninstalling the Game deletes its data from your phone. You can delete the Google backup in your Google account's backup settings. We hold no data about you, so there is no separate deletion request to send to us. Data processed by AdMob is covered by Google's privacy policy."] },
            { h: "8. Changes and contact", p: ["If this policy changes, this page and its date will be updated. Questions: caannoo666@gmail.com"] }
          ]
        }
      }
    }

    /* ------------------------------------------------------------------
       ŞABLON — yeni oyun için kopyala, yukarıdaki son "}" işaretinden sonra
       bir virgül koyup yapıştır ve alanları doldur:

    {
      id: "oyun-adi",
      order: 10,
      featured: false,
      status: "development",
      accent: "#2E9BFF",
      title: { tr: "Oyun Adı", en: "Game Name" },
      tagline: { tr: "Tür", en: "Genre" },
      short: { tr: "Kısa açıklama (80 karakter).", en: "Short description (80 characters)." },
      description: { tr: ["Paragraf 1", "Paragraf 2"], en: ["Paragraph 1", "Paragraph 2"] },
      features: { tr: ["Özellik"], en: ["Feature"] },
      genres: { tr: ["Bulmaca"], en: ["Puzzle"] },
      languages: ["tr", "en"],
      ageRating: "",
      platforms: ["Android"],
      package: "com.ornek.oyun",
      links: { googlePlay: "" },
      media: {
        icon: dir("oyun-adi") + "icon.webp",
        cover: dir("oyun-adi") + "cover.webp",
        screenshots: shots("oyun-adi", 4),
        orientation: "landscape"
      },
      contactEmail: "",
      privacy: {
        mode: "template",
        published: false,
        updated: "",
        dataSafety: { ownServer: false, ads: "admob", adConsentForm: true, iap: true, playGames: false,
                      cloudSave: false, analytics: false, crashReporting: false, localNotifications: false,
                      minAge: 13, accountSystem: false }
      }
    }
    ------------------------------------------------------------------ */
  ];

  window.CANO66_GAMES = GAMES.sort((a, b) => (a.order || 999) - (b.order || 999));
})();
