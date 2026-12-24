# AGENTS.md — SNOW STRIKE: Sınıf Arenası Geliştirici ve Ajan Kuralları

## 1. Proje Özeti
**SNOW STRIKE: Sınıf Arenası**, karlı bir Mini Counter-Strike haritasında geçen, 6 sınıf arkadaşının ve bölüm sonu boss karakteri **Emre Hoca**'nın yer aldığı, retro 2D piksel art tarzında, Türkçe ve İngilizce (`TR/EN`) anlık dil geçişi destekli tek kişilik tarayıcı arena savaş oyunudur.

## 2. Mimari ve Dosya Yapısı
- `index.html`: Giriş ekranı, 6 karakterli seçim ekranı (yalnızca isim, özel nesne ve stat çubukları), savaş arenası HUD katmanı, silah slotları, Emre Hoca boss can barı ve mobil dokunmatik kontroller.
- `css/style.css`: `#140A24` (koyu mor), `#C8A2FF` (lila), `#39FF14` (neon yeşil) ve `#FFCC00` (boss sarısı) retro piksel tasarım sistemi, mobil medya sorguları ve `@media (prefers-reduced-motion: reduce)` kuralları.
- `js/i18n.js`: Türkçe ve İngilizce tüm arayüz, karakter özel nesne adları, harita etiketi ve boss uyarısı metinleri.
- `js/sprites.js`: 6 oynanabilir karakterin dengeli stat tanımları ve Canvas piksel matrisi çizimleri, özel fırlatılan nesneler, `M4` / `Pistol` / `Yumruk` çizimleri, büyük boyutlu gözlüklü ve siyah saçlı **Emre Hoca** boss sprite'ı ve `Claude AI`, `Gemini`, `Antigravity` kapak mermileri.
- `js/map.js`: Karlı evler, siper sandıkları, zıplanabilir alçak buz bariyerleri, çarpışma fiziği ve alt kısımdaki canlı Minimap / Radar (rakipler kırmızı nokta, Emre Hoca `!` işareti).
- `js/game.js`: 60 FPS oyun döngüsü, iframe/canvas odak koruması, hem `e.code` hem `e.key` destekli klavye/işaretçi kontrolleri, 4 silah modu (`1: Özel Nesne`, `2: M4`, `3: Pistol`, `4: Yumruk`, `Q: Döngü`, `V: Hızlı Yumruk`), engel aşan NPC ve Emre Hoca boss yapay zekası, `prefers-reduced-motion` kontrolü ve mobil dokunmatik girdi yönetimi.
- `resimler/`: Oyundaki tüm görsel dosyaların ana kaynağı (`yucekurt.jpg`, `aral.jpg`, `duru.jpg`, `beyza.jpg`, `omer.jpg`, `aliozgur.jpg`, `emrehoca.png`, `kapak_claude.jpg`, `kapak_gemini.jpg`, `kapak_antigravity.jpg`). Mevcut MVP bağlantılarını kırmamak adına `assets/portraits/` kopyaları da korunur.

## 3. Yasaklar (Kesin Kurallar)
1. **Emoji Kullanmak Yasaktır**: HTML, CSS, JavaScript dosyalarında, oyun içi HUD/buton metinlerinde ve bu dokümanda hiçbir emoji veya emoji olarak işlenen sembol yer alamaz. İkonlar yalnızca Canvas piksel matrisi, saf CSS piksel kutuları, inline piksel SVG veya ASCII işaretleriyle (`>`, `<`, `!`, `+`, `[R]`) üretilmelidir.
2. **Hazır (Stok) Fotoğraf Kullanmak Yasaktır**: Harici stok fotoğraf servislerinden (Unsplash, Pexels, Pixabay vb.) veya internetten alınmış hazır fotoğraf ve gerçek fotoğraf kullanmak kesinlikle yasaktır. Yalnızca proje için özel üretilmiş piksel art görseller kullanılabilir.
3. **Görsel Klasörü Kuralı (`resimler/`)**: Oyunda kullanılan tüm karakter portreleri, boss portresi ve AI kapak görselleri `resimler/` klasöründen çağrılmalıdır. Mevcut çalışan görsel yolları ve MVP mekanikleri bozulmamalıdır.
4. **Ekstra Doküman Oluşturmak Yasaktır**: Çalışma dizininde dokümantasyon dosyası olarak yalnızca `AGENTS.md` bulunmalıdır; ek `README.md` veya benzeri yan dokümanlar oluşturulmamalıdır.

## 4. Erişilebilirlik (`prefers-reduced-motion`)
- `css/style.css` içindeki `@media (prefers-reduced-motion: reduce)` bloğu tüm CSS geçişlerini, buton hareketlerini ve yanıp sönme (`blink-slow`) animasyonlarını kapatır.
- `js/game.js` içinde `window.matchMedia('(prefers-reduced-motion: reduce)')` canlı olarak izlenir. Kullanıcı hareket azaltmayı tercih ettiğinde:
  - Kamera sarsıntısı (`screenShake`) sıfırlanır.
  - Tam ekran kırmızı hasar flaşı (`#damage-flash`) devre dışı bırakılır.
  - Mermilerin dönme animasyonu sabitlenir, kar yağışı hızı ve parçacık sayısı azaltılır.
- Yeni eklenecek her görsel efekt `prefersReducedMotion` bayrağını kontrol etmek zorundadır.

## 5. Mobil Uyum ve Dokunmatik Kontroller
- Arayüz `360px` genişlikten masaüstü geniş ekranlara kadar taşma yapmadan ölçeklenmelidir.
- `< 768px` dar ekranlarda radar (`#radarCanvas`) kompakt boyuta küçülür ve ekranın alt bölümünde sanal `W/A/S/D` yön tuşları ile `SİLAH`, `ZIPLA`, `YUMRUK`, `ATEŞ` dokunmatik butonları (`#mobile-controls`) aktif olur.
- Dokunmatik kullanımda oyuncu ateşi en yakın rakibe veya Emre Hoca'ya otomatik yönelir.

## 6. Çift Dil (`TR/EN`) Desteği
- Kullanıcı her ekranda `TR | EN` butonuyla sayfayı yenilemeden dil değiştirebilir; yeni eklenen her metin `js/i18n.js` içinde hem `tr` hem `en` anahtarına sahip olmalıdır.

## 7. Çalıştırma ve GitHub Pages Yayınlama
- Derleme adımı gerektirmez; tüm dosya yolları görelidir (`resimler/...`, `css/style.css`, `js/...`) ve doğrudan GitHub Pages üzerinde statik olarak çalışır.
- Yerel önizleme için proje kök dizininde `python3 -m http.server 8080` komutu yeterlidir.
