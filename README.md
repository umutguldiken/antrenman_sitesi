https://drive.google.com/drive/folders/1y54QaOzWijebwY6WAaBAhWTqfanzsTyf?usp=sharing
(Antrenman ve Aktivite Takip)

Ağ Tabanlı Programlamaya Giriş dersi kapsamında geliştirilen, saf **HTML5**, **CSS3** ve **JavaScript** ile hazırlanmış web tabanlı antrenman programı oluşturma ve günlük aktivite takip uygulamasıdır.

## Proje Yapısı

```text
antrenman_sitesi/
├── index.html          # Ana sayfa ve popüler antrenman programları tanıtımı
├── builder.html        # Antrenman programı oluşturma ve taslak kart hazırlama sayfası
├── tracker.html        # Günlük antrenman/aktivite kaydı ve geçmiş tablosu sayfası
├── css/
│   └── still.css       # Ortak sayfa düzeni, Flexbox kart yapısı, form ve tablo stilleri
└── js/
    └── app.js          # DOM seçimleri, egzersiz dizisi yönetimi ve dinamik ekleme/silme işlemleri

    Nasıl Çalışır?
Çalıştırma: Harici bir sunucu veya paket kurulumu gerektirmez. index.html, builder.html veya tracker.html dosyasını tarayıcıda açarak (veya VS Code üzerinden Live Server ile) doğrudan kullanabilirsin.

Program Oluşturma (builder.html):

Program adı, hedef ve haftalık gün sayısı girilir.

Egzersiz adı, kas grubu, set ve tekrar sayıları girilip Egzersizi Programa Ekle butonuna basıldığında kayıtlar js/app.js içindeki exercises dizisine eklenir ve renderExercises() fonksiyonuyla taslak listede gösterilir.

Listedeki her satırın yanındaki Sil butonu (data-index ve splice) ile ilgili hareket listeden çıkarılabilir.

Program adı ve en az bir egzersiz eklendikten sonra Programı Kaydet form gönderimi (event.preventDefault()) ile sayfa yenilenmeden alt kısımdaki #program-cards-container alanında yeni bir program kartı (<article>) oluşturulur; ardından taslak liste ve form sıfırlanır.

Günlük Aktivite Takibi (tracker.html):

Tarih, egzersiz/aktivite adı, ağırlık (kg), tekrar/süre ve not bilgileri girilip Aktiviteyi Kaydet butonuna basıldığında form gönderimi yakalanır.

Yeni verilerle <tr> ve <td> hücreleri oluşturularak #tracker-tbody tablosunun sonuna eklenir; boş bırakılan ağırlık, tekrar/süre ve not alanlarına "-" yazılır ve form temizlenir.