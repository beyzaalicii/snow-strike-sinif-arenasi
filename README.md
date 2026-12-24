# Snow Strike: Sınıf Arenası

Link: https://beyzaalicii.github.io/snow-strike-sinif-arenasi/
Hazırlayan: Beyza (YÖBİ2213 Lab)

## Fikir
**Snow Strike: Sınıf Arenası**, karlı bir Mini Counter-Strike haritasında geçen, 6 sınıf arkadaşının (Yücekurt, Aral, Duru, Beyza, Ömer, Ali Özgür) ve bölüm sonu boss karakteri **Emre Hoca**'nın yer aldığı, retro 2D piksel art tarzında tek kişilik bir tarayıcı arena oyunudur. Amaç, seçilen karakterin özel fırlatılan nesnesi ve klasik silah geçişleriyle sınıf rakiplerini eleyip 5 dakikalık canlı sunum akışında rahatça oynanabilen eğlenceli bir boss kapışması sunmaktır.

## İmza etkileşimi
- **Karlı Mini-CS Arenası ve Yönlü Düz Atış**: Oyuncu `WASD` veya ok tuşlarıyla karlı evlerin, sandıkların ve zıplanabilir buz bariyerlerinin arasında hareket eder; mermiler ve özel nesneler fare sapması olmadan her zaman karakterin son hareket ettiği yöne (4 ana yön ve çapraz hareket dahil) düz gider.
- **Karakterlere Özel Atışlar ve 4 Silah Modu**: Her karakterin kendine özgü bir fırlatma nesnesi vardır (Futbol Topu, Basket Topu, Oje, Purple Terea, Amerikan Futbolu Topu, Modern Dans Çemberi). Oyuncu `1-4` veya `Q` tuşlarıyla Özel Nesne, `M4`, `Pistol` ve `Yumruk` arasında anlık geçiş yapabilir.
- **Mor Siper Bloğu (`E`)**: Oyuncu sıkıştığında `E` tuşuna (veya HUD/mobil `SİPER` butonuna) basarak baktığı yöne dik, düşman ve boss mermilerini durduran mor renkli koruyucu bir blok yerleştirebilir (en fazla 3 aktif blok, 2.5 saniye bekleme süresi).
- **Alt Radar ve Boss Emre Hoca (`!`)**: Sol alttaki canlı taktik radarda oyuncu yeşil nokta, rakipler kırmızı nokta, mor siperler mor kutu ve 150 skorda (veya `B` tuşuyla) arenaya inen **Emre Hoca** sarı `!` işaretiyle takip edilir. Emre Hoca, `Claude AI`, `Gemini` ve `Antigravity` kapak görsellerini mermi olarak fırlatır.
- **Elenen NPC'lerin Solup Haritada Kalması**: Elenen rakipler haritadan tamamen silinmez; renkleri soluklaşarak oldukları yerde kalır ve altlarında dil seçimine göre `ELENDİ` / `ELIMINATED` dipyazısı görünür.

## Görsel dil
- **Tarz**: Retro 2D piksel art arcade estetiği, keskin kenarlı piksel kutular (`image-rendering: pixelated`), hafif CRT tarama çizgileri ve kar yağışı atmosferi.
- **Renk paleti**:
  - Koyu mor arka plan: `#140A24`
  - Lila vurgu ve çerçeveler: `#C8A2FF`
  - Neon yeşil aktif/oyuncu vurgusu: `#39FF14`
  - Boss ve uyarı vurgusu: `#FFCC00`
- **Tipografi**: `Press Start 2P` (Google Fonts) ve yedek olarak `monospace`.
- **`resimler/` görsel üretimi ve kurallar**: Hazır/stok fotoğraf ve emoji kullanılmadı. 6 karakter portresi (`yucekurt.jpg`, `aral.jpg`, `duru.jpg`, `beyza.jpg`, `omer.jpg`, `aliozgur.jpg`) ve 3 AI kapak görseli (`kapak_claude.jpg`, `kapak_gemini.jpg`, `kapak_antigravity.jpg`) özel piksel art olarak üretildi; Emre Hoca portresi (`emrehoca.png`) piksel art olarak Python/PIL ile oluşturuldu.
- **Örnek stil promptu**:
  `Retro 16-bit pixel art portrait of a student in a snowy arcade arena, dark purple (#140A24) background, lilac (#C8A2FF) and neon green (#39FF14) rim lighting, crisp pixel edges, no text, no stock photo style.`

## Teknolojiler ve kütüphaneler
1. **HTML5 Canvas 2D API (Vanilla JavaScript)**: Karlı harita, karakter/boss sprite çizimleri, çarpışma fiziği, mermi/mor siper sistemi ve canlı radar döngüsünü derleme gerektirmeden çalıştırır.
2. **Tailwind CSS (CDN)**: Menü ekranları, karakter seçim kartları, HUD yerleşimi ve mobil uyumlu ızgara düzenini hızlıca stillendirir.
3. **Web Audio API**: Harici ses efekt dosyası gerektirmeden buton tıklama (`click`) ve atış/siper ses efektlerini anlık olarak sentezler.

## Yapay zekâ ile nasıl çalıştım
- **Kullanılan araçlar**: Google Antigravity (kod üretimi, hata ayıklama, görsel üretim aracı ve yerel sunucu doğrulaması).
- **En çok işe yarayan 3 prompt**:
  1. Karakter seçim ekranından fiziksel görünüm metinlerini kaldırıp yalnızca isim, özel nesne ve stat çubuklarını tutma + hareket/odak donma hatasını çözme promptu.
  2. Fare imleciyle nişan almayı kapatıp mermilerin her zaman `WASD`/ok tuşları yönüne düz gitmesini, mor siper bloğunu (`E`) ve elenen NPC'lerin solup `ELENDİ` yazısıyla kalmasını isteyen revize promptu.
  3. 4. ve 5. adımlarda silah geçişleri (`M4`/`Pistol`/`Yumruk`), Emre Hoca boss kapak atışları ve anlık `TR/EN` dil desteğini mevcut MVP'yi bozmadan ekleme promptu.
- **Düzeltilen kritik hatalar**: Oyuncunun arenada odak kaybı nedeniyle hareket etmemesi (`canvas` odaklanması ve capture fazında hem `e.code` hem `e.key` dinlenmesiyle çözüldü) ve fare imlecine bağlı çapraz atış sapması (nişanın tamamen hareket yönüne bağlanmasıyla giderildi).
- **En önemli tasarım değişikliği**: Tüm NPC'lerin aynı anda oyuncunun üstüne saldırması yerine aynı anda en fazla 2 NPC'nin yaklaşması, Aral/Beyza/Duru'nun 2 özel atışta elenmesi ve oyuncunun sıkıştığında `E` ile mor siper koyabilmesi.
- **Kabul edilmeyen öneri**: Oyunun alt kısmında sabit sergi sorusu/cevap kutusu tutma yaklaşımı arayüzü kalabalıklaştırdığı için kaldırıldı; sergi cevabı harici form üzerinden girilecek şekilde sadeleştirildi.

## Zorluklar ve öğrendiklerim
- **Odak ve girdi yönetimi**: Canvas tabanlı oyunlarda butonlara tıkladıktan sonra klavye odağının kaybolmaması için her HUD etkileşiminde odağın tekrar `#gameCanvas` üzerine alınması gerektiğini öğrendim.
- **Görsel ve oyun dengesi**: Sunumda 5 dakikada keyifle oynanabilmesi için düşman saldırı temposu, boss canı (260 CAN) ve yönlü düz atışın görsel okla desteklenmesi oynanabilirliği belirgin şekilde artırdı.
- **Tarayıcı ses politikaları**: Arka plan müziğinin sayfa yüklenince otomatik zorlanmak yerine ilk kullanıcı tıklamasında başlaması ve müzik ile SFX için iki ayrı aç/kapat butonu konulması tarayıcı kısıtlarına uyumlu sorunsuz bir deneyim sağladı.

## Kaynaklar ve lisanslar
- **Yazı tipi**: `Press Start 2P` — Google Fonts (SIL Open Font License 1.1).
- **Arka plan müziği**: `alex-morgan-techno-warehouse-537487.mp3` — Telifsiz (royalty-free) müzik parçası, proje kök dizininde doğrudan `.mp3` olarak yer alır.
- **Görseller**: `resimler/` klasöründeki tüm portreler ve kapak görselleri bu proje için özel üretilmiş piksel art varlıklardır; stok fotoğraf içermez.
- **Ses efektleri**: Harici dosya içermez; `js/game.js` içinde Web Audio API ile üretilir.

## GitHub Pages Yayın Kontrol Listesi ve Sergi Notu
1. **Repo temizliği**: Repoya `__MACOSX`, `.zip` arşivleri (ör. `alex-morgan-techno-warehouse-537487_2.mp3.zip`) veya geçici/yedek dosyaların girmediğinden emin ol. Kök dizinde yalnızca `index.html`, `css/`, `js/`, `resimler/`, `alex-morgan-techno-warehouse-537487.mp3`, `AGENTS.md` ve `README.md` bulunmalıdır.
2. **GitHub Pages ayarı**: Repo `Settings -> Pages -> Deploy from a branch` altında `main` dalını ve `/ (root)` klasörünü seç; yayınlanan canlı URL'yi bu `README.md` dosyasının en üstündeki `Link:` satırına yapıştır.
3. **Gizli pencere (Incognito) doğrulaması**:
   - Canlı GitHub Pages adresini gizli pencerede aç ve `F12 -> Network` ile `Console` sekmelerini izle.
   - `resimler/` altındaki tüm karakter/boss/kapak görsellerinin ve `alex-morgan-techno-warehouse-537487.mp3` dosyasının **HTTP 200** döndüğünü doğrula.
   - İlk tıklamada arka plan müziğinin başladığını, `MÜZİK` ve `SFX` butonlarının ayrı ayrı çalıştığını ve `Console` sekmesinde hata olmadığını kontrol et.
4. **Sergi formu notu**: Ziyaretçi sergi sorusunun cevabı oyun ekranında yer almaz; sergi formunda doğrudan `misy csgo` olarak girilecektir.
