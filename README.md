https://drive.google.com/drive/folders/1y54QaOzWijebwY6WAaBAhWTqfanzsTyf?usp=sharing
(Antrenman ve Aktivite Takip)

Ağ Tabanlı Programlamaya Giriş dersi kapsamında geliştirilen, saf **HTML5**, **CSS3** ve **JavaScript** ile hazırlanmış web tabanlı antrenman programı oluşturma ve günlük aktivite takip uygulamasıdır.

## Proje Yapısı

```text
antrenman_sitesi/
├── index.html          # Ana sayfa, giriş görseli ve popüler antrenman programları
├── builder.html        # Antrenman programı oluşturma sayfası
├── tracker.html        # Kayıt formu, istatistikler, grafik, rekorlar ve geçmiş tablosu
├── css/
│   └── still.css       # Ortak stiller, karanlık mod renkleri ve mobil düzen
├── js/
│   ├── app.js          # Formlar, listeler, grafik, rekorlar ve localStorage işlemleri
│   └── theme.js        # Kayıtlı temayı sayfa çizilmeden önce uygular
└── img/                # Fotoğraflar, egzersiz animasyonu ve sekme ikonu
```

## Nasıl Çalışır?

**Çalıştırma:** Sunucu veya paket kurulumu gerekmez. `index.html` dosyasını tarayıcıda açmak (veya VS Code Live Server) yeterlidir.

**Hazır programlar (index.html):** "Bu Programı İncele" programın detayını açar. "Bu Rutine Göre Program Oluştur" butonu `builder.html?program=ppl` gibi bir adrese gider ve program adı, hedef, gün sayısı ve egzersizler otomatik doldurulur.

**Program oluşturma (builder.html):** Egzersizler `exercises` dizisine eklenir ve taslak listede gösterilir. Program kaydedilince yeni bir program kartı oluşur.

**Takip paneli (tracker.html):**

- Tarih, egzersiz, ağırlık, tekrar, süre, adım ve not kaydedilir; kayıtlar filtrelenebilir ve silinebilir.
- İstatistik kartları toplam kayıt, hacim (ağırlık x tekrar), adım ve son antrenman tarihini gösterir.
- Gelişim grafiği, seçilen egzersizin günlük en yüksek ağırlığını kütüphane kullanmadan `<canvas>` ile çizer.
- Kişisel rekorlar her egzersizde kaldırılan en yüksek ağırlığı gösterir.

**Karanlık mod:** Menüdeki 🌙 butonu CSS değişkenlerini değiştirir.

**Veri saklama:** Programlar, kayıtlar ve tema seçimi tarayıcının `localStorage` alanında tutulur; sayfa kapatılınca kaybolmaz.

## Görseller

Fotoğraflar Unsplash'ten alınmıştır (Unsplash Lisansı, ücretsiz kullanım):

- `hero.jpg`: [Salman Sidheek](https://unsplash.com/photos/iW79tgCbiMs)
- `ppl.jpg`: [Eduardo Cano Photo Co.](https://unsplash.com/photos/gP9rAnGJBRo)
- `fullbody.jpg`: [Jason Grant](https://unsplash.com/photos/m4Jqyv5VwqY)
- `kardiyo.jpg`: [sporlab](https://unsplash.com/photos/XiZ7pRvCzro)
