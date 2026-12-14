# Spend Yield Defteri

Spend Yield'ın hikâyesini anlatan blog (Astro).

## Çalıştırma

```bash
npm install     # yalnızca ilk sefer
npm run dev     # http://localhost:4321
```

## Yeni yazı ekleme

1. `src/pages/yazilar/` içinde mevcut yazının bir kopyasını oluştur (ör. `pythondan-mobile.md`).
2. Üstteki bilgileri güncelle: `sira`, `baslik`, `ozet`, `tarih`, `okuma`, `bolum`.
3. Fotoğrafları `public/foto/` içine koy, yazıda şöyle kullan:

```html
<figure>
  <img src="/foto/dosya-adi.jpg" alt="Fotoğrafta ne var" />
  <figcaption>fotoğraf açıklaması</figcaption>
</figure>
```

- Büyük alıntı: satırın başına `> ` koy.
- Ara çizgi: tek satırda `---`
- Yazı yayınlanınca `src/pages/index.astro` içindeki `yakinda` listesinden ilgili satırı sil.

## Yayın

Site GitHub Pages'te: https://batuhanby1247-byte.github.io

Güncellemek için: değişiklikleri yap, sonra `npm run yayinla` çalıştır (site 1–2 dakikada güncellenir). Kaynak dosyaları yedeklemek için ayrıca GitHub Desktop'ta **Commit** + **Push** et.
