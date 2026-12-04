# Betavivess Steel — Demircan Şirketler Grubu

Tek sayfalık, bağımlılıksız (saf HTML/CSS/JS) tanıtım sitesi. Derleme adımı yoktur; dosyalar olduğu gibi GitHub Pages'te yayınlanır. Yazı tipleri sitenin içinde (`assets/fonts`) durur, dışarıdan hiçbir CDN'e bağlanmaz.

```
index.html               → sayfanın kendisi (hizmetler, kurumsal, proje, galeri, süreç, teklif formu)
sitemap.xml              → arama motorları için site haritası
robots.txt               → tarama izni ve sitemap adresi
assets/css/style.css     → tasarım (renkler en üstte :root içinde)
assets/js/config.js      → TELEFON, E-POSTA, WHATSAPP MESAJI ve GALERİ LİSTESİ (düzenlenecek tek dosya)
assets/js/main.js        → menü, galeri, teklif formu, animasyonlar
assets/img/logo.svg      → yatay logo (BETAVIVESS / STEEL)
assets/img/logo-mark.svg → yalnızca "B" simgesi
assets/img/favicon.svg   → sekme ikonu; apple-touch-icon.png → iPhone ana ekran ikonu
assets/img/og-image.png  → WhatsApp / sosyal medyada paylaşılınca çıkan kapak görseli (1200×630)
assets/img/tabela*.webp  → ana sayfadaki marka tabela görseli (konsept çizim)
assets/img/gallery/      → iş fotoğrafları buraya
```

## 1. Teklif formu nasıl çalışıyor?

Site statik olduğu için sunucu tarafı yoktur. Ziyaretçi formu doldurup **WhatsApp ile Gönder** derse `wa.me` bağlantısı hazır mesajla açılır; **E-posta ile Gönder** derse e-posta uygulaması hazır konu ve metinle açılır. Mesajı ziyaretçi kendisi gönderir. Alıcı numara ve e-posta `assets/js/config.js` içindedir (`whatsappNumber`, `email`).

Hizmet türü listesi `index.html` içindeki `<select id="q-hizmet">` öğesindedir; hizmet adlarını değiştirirseniz hizmet kartlarındaki `data-service` değerlerini de aynı yazın.

## 2. Fotoğraf eklemek

1. Fotoğrafı `assets/img/gallery/` klasörüne koyun. Dosya adında Türkçe karakter ve boşluk kullanmayın (ör. `demir-kapi-1.webp`). Önerilen: en fazla ~1600 px, 300 KB altı WebP veya JPG.
2. `assets/js/config.js` dosyasında `window.GALLERY` listesine bir satır ekleyin:
   ```js
   { src: "assets/img/gallery/demir-kapi-1.webp", title: "Demir Kapı", category: "kapi", alt: "Demir bahçe kapısı imalatı" },
   ```
3. `category` değerleri: `celik` (Çelik Konstrüksiyon), `cati` (Çatı & Panel), `kapi` (Kapı & Çit), `montaj` (Montaj). Filtre düğmeleri yalnızca fotoğrafı olan kategorileri gösterir.
4. Galerinin sonundaki “Daha fazlası Instagram'da” kartı otomatik görünür.

## 3. E-posta / telefon değiştirmek

`assets/js/config.js` en üstteki alanlar (`email`, `phoneDisplay`, `phoneIntl`, `whatsappNumber`, `whatsappMessage`). JavaScript kapalı tarayıcılar için `index.html` içindeki e-posta ve telefon satırlarında da aynı bilgiler yazılıdır; isterseniz orayı da değiştirin.

## 4. GitHub Pages'te yayınlamak

1. Depo adı `KULLANICIADI.github.io` ise adres `https://KULLANICIADI.github.io/` olur.
2. Bu klasörün **içindekileri** (index.html en üstte olacak şekilde) depoya yükleyin ("Add file → Upload files").
3. **Settings → Pages → Source: Deploy from a branch**, Branch: `main`, klasör: `/ (root)` → **Save**.
4. Yayın adresi `https://demircankardeslerferforje.github.io/` dışında bir şey olursa `index.html` içindeki `canonical`, `og:url`, `og:image`, `twitter:image` ve JSON-LD içindeki `url` / `logo` / `image` satırlarını, ayrıca `sitemap.xml` ve `robots.txt` içindeki adresleri yeni adresle değiştirin.

## Yerelde denemek

Klasörde `python3 -m http.server 8000` çalıştırıp tarayıcıda `http://localhost:8000` açın.
