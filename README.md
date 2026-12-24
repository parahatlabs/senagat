# SENAGAT

Türkmenistan için Türkmence, çevrimdışı kullanılabilen React ve Three.js sanayi haritası.

## Çalıştırma

Node.js 22.12+ ile `npm ci` ve `npm run dev` çalıştırın.

Sunum için `npm run build` ardından `npm run preview` çalıştırın. Tarayıcıda http://localhost:4173/ adresini açın. Üretim sürümü ilk yüklemede tüm uygulama dosyalarını önbelleğe alır. Servis çalışanı localhost veya HTTPS gerektirir. Harici kaynak bağlantıları internet gerektirir. Sitedeki bilgi düğmesi açılış sahnesini tekrar oynatır. Ses varsayılan olarak kapalıdır.

Harita ve tesis sayfalarındaki güneş ve ay düğmeleri gündüz ve gece temaları arasında geçiş yapar. İlk açılışta gündüz teması kullanılır. Tarayıcı seçiminizi saklar ve açık tesis pencerelerine uygular.

## Veri ekleme

`src/data.js` içindeki `sites` dizisinin her satırı sırayla benzersiz kısa ad (slug), sektör numarası, tesis adı, şehir, vilayet, boylam, enlem, ürün, açıklama, kaynak URL'si, isteğe bağlı açılış yılı ve tasarım kapasitesidir. Sektörlerin sırası `sectors` ile belirlenir. Değişiklikten sonra yeniden derleyin.

İlk 19 kayıt örnek bir seçkidir. Konumlar yaklaşık şehir veya ilçe düzeyindedir. Her kaydın kaynak bağlantısı ayrıntı panelindedir. 3B yapılar sektörel temsillerdir. Harita ölçüm veya navigasyon amaçlı değildir.

## Harita

- [NASA Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/) — GIBS BlueMarble_NextGeneration uydu mozaiği
- [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) — Mapzen Terrarium yükseklik verisi ve gölgelendirme
- [Natural Earth](https://www.naturalearthdata.com/) — 1:10m ülke ve idari sınırlar
- [Three.js Dünya dokusu](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg) — açılış
- Web Mercator z8, x 160–179, y 90–106. Renk ve sınır işlemleri uygulanmış yerel doku public/atlas.webp içinde.

## Kontrol

Önizleme sunucusu çalışırken `npx playwright install chromium` ardından `npm test` komutuyla filtre, gruplama, yakınlaştırma ve çevrimdışı aramayı kontrol edin.

## Tesis ayrıntıları

`src/data.js` içindeki her kısa ad için `src/technology.js` dosyasına hammadde, üretim aşamaları, açıklama ve varsa kitap sayfalarını ekleyin. `src/photos.json` aynı kısa adı kullanarak fotoğraf dosyalarını, Türkmence açıklamaları ve kaynak sayfalarını eşleştirir. Her kaynak yalnızca ilgili ürün, tesis veya sektör için kullanılır. Örnek görsellerin açıklamasında “Mysal” ya da “nusgasy” ifadesini kullanın.

`public/photos` ve `public/books` altındaki dosyalar derlemede çevrimdışı önbelleğe alınır. PDF kesitleri kullanıcının paylaştığı M. Gurbanow, *Amaly himiýa* (2010) ve M. Geldinyýazow, *Türkmenistanyň tebigy baýlyklary we olary gaýtadan işlemek* (2010) kitaplarından alınmıştır. Dosya adları basılı sayfa numaralarını gösterir. Dış kaynakların ve kitap alıntılarının yeniden dağıtım izinleri doğrulanmadı.

## GitHub Pages

[Canlı uygulama](https://parahatlabs.github.io/senagat/) GitHub Pages üzerinde çalışır. `main` dalına her gönderimde `.github/workflows/pages.yml` bağımlılıkları kilit dosyasından kurar, uygulamayı derler ve yalnızca `dist` dizinini yayınlar. Haritanın, tesis sayfalarının ve çevrimdışı kaynakların canlı sürümünü doğrulamak için `ATLAS_URL=https://parahatlabs.github.io/senagat/ npm test` komutunu kullanabilirsiniz.

## Etkileşimli üretim şemaları

Tesis sayfasındaki **Tehnologik shema** düğmesi 2D çizime gider. Ekipmanı seçerek veya oklarla ilerleyerek açıklamaları inceleyebilirsiniz. Büyütme penceresi, kaydırma ve SVG indirme çevrimdışı çalışır. Şemalar eğitim amaçlı sadeleştirilmiştir. Aynı üretim yöntemini kullanan tesisler çizimleri paylaşır.

Yeni bir tesis eklerken `src/process/flows.js` içindeki `flows` tablosuna tesisin kısa adını ve ilgili süreçleri ekleyin. Ekipmanlar `src/process/Equipment.jsx` içinde çizilir. Bir aşamadaki ekipmana özel açıklama belirtilmezse o aşamanın `src/technology.js` açıklaması gösterilir.
