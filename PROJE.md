# PROJE.md

## Fikir

Sınıf arkadaşlarının ve dersin hocası **Emre Hoca**'nın karakter/NPC olarak yer aldığı, **karlı bir atmosferde mini Counter-Strike tarzı** (duvarlı ve ev görünümlü haritada) geçen, retro 2D piksel art tarzında, tarayıcıda oynanan tek kişilik arena savaş oyunu (TR/EN destekli).

## Kimin için

Aynı dersi ve okulu paylaşan sınıf arkadaşları ve dersin hocası (Emre Hoca).

## His

Nostaljik, yüksek enerjili, taktiksel ve komik bir retro atari (arcade) savaş deneyimi.

## İmza etkileşimi

Seçilen 6 karakterin her birinin kendine özgü bir nesne fırlatarak hasar vermesi (ve vazgeçilmez tek özellik). Seçilmeyen diğer 5 karakter haritanın kalan yerlerine rastgele dağılır ve rakip/NPC olarak savaşır. Ayrıca bölüm sonu canavarı (Emre Hoca) da kendi AI kapak görsellerini fırlatır:

* **Yücekurt:** Futbol topu

* **Aral:** Basket topu

* **Duru:** Oje

* **Beyza:** Purple Terea

* **Ömer:** Amerikan futbolu topu

* **Ali Özgür:** Modern dansta kullanılan bir obje (ör. kurdele/çember)

* **Emre Hoca (Boss):** Claude AI, Gemini ve Antigravity kapak/logo görsellerini fırlatır.

## Karakter Tasarımları ve Görsel Detaylar

*Antigravity veya görsel üretim araçları için piksel art çizim rehberi:*

* **Duru:** Sarı saçlı.

* **Beyza:** Kahverengi uzun saçlı.

* **Yücekurt:** Dövmeli.

* **Aral:** Top sakallı.

* **Ömer:** Üzerinde Amerikan futbolu ceketi (varsity/football jacket).

* **Ali Özgür:** Ayağında Puma Speedcat ayakkabıları.

* **Emre Hoca (Boss):** Diğer karakterlere göre **daha büyük** boyutlu, gözlüklü ve siyah saçlı.

## Bölümler

1. **Giriş Ekranı:** Oyun başlığı, TR/EN dil değiştirme butonu, `START` butonu.

2. **Karakter Seçim Ekranı:** 6 oynanabilir karakter kartı (piksel portre, isim, özel nesne/güç açıklaması). Seçilen karakter oyuncu olur, kalan 5 karakter haritaya rastgele dizilir.

3. **Savaş Arenası (Karlı Mini-CS Haritası):** Duvar, siper ve ev görünümlü karlı 2D taktiksel alan; üstte can barı, skor, silah göstergesi (M4 / Pistol / Yumruk / Özel Nesne); **altta mini harita (radar)** — düşmanlar **kırmızı nokta (`•`)**, Emre Hoca ise **ünlem (`!`)** işareti ile görünür.

4. **Bölüm Sonu (Boss) & Oyun Sonu Ekranı:** Emre Hoca'ya karşı final savaşı, kazanma/kaybetme durumu, final skoru ve `TEKRAR OYNA` butonu.

## Diğer etkileşimler

* Sağ, sol, ileri, geri hareket ve zıplama.

* Silah değiştirme (M4 vs. Pistol) ve yakın temasta yumruk saldırısı.

* Seçilmeyen karakterlerin haritaya rastgele dağılması (random spawn).

* Alt kısımda anlık güncellenen **Minimap / Radar** (düşmanlar: kırmızı nokta, Emre Hoca: `!` işareti).

* Skor artışı ve hasar aldıkça azalan can barı.

* Türkçe / İngilizce (TR/EN) anlık dil geçişi.

## Görsel dil

* **Stil:** Retro 2D piksel art, karlı atmosfer (hafif kar yağışı efekti, karlı duvarlar ve ev çatıları), keskin kenarlı arayüz kutuları, atari tarzı piksel font.

* **Renk Paleti:** Koyu mor arayüz arka planı (`#140A24`), lila vurgular ve çerçeveler (`#C8A2FF`), neon yeşil aksiyon/can/skor efektleri (`#39FF14`), harita içinde karlı gri-beyaz-buz mavisi zemin/duvar kontrastı.

## Üretilecek görseller

* **6 Karakter Sprite/Portresi (Beyza, Yücekurt, Aral, Duru, Ömer, Ali Özgür):** Yukarıdaki fiziksel detaylara göre çizilmiş; seçim kartlarında ve arenada oyuncuyu temsil eder.

* **Emre Hoca (Boss) Sprite'ı:** Diğerlerinden büyük, gözlüklü, siyah saçlı; boss aşamasında arenaya iner.

* **6 Özel Fırlatılan Nesne:** Futbol topu, basket topu, oje, purple Terea, Amerikan futbolu topu, modern dans objesi.

* **3 AI Kapak/Logo Görseli (Boss Mermileri):** Claude AI, Gemini ve Antigravity piksel art ikonları/kapakları.

* **2 Silah İkonu (M4 & Pistol):** Silah seçimi ve HUD göstergesi için.

* **Karlı Mini-CS Harita Karoları (Tiles):** Karlı zemin, duvar/siper blokları ve basit ev/bina görünümleri.

* **Minimap / Radar İkonları:** Düşmanlar için kırmızı nokta, Emre Hoca için dikkat çeken ünlem (`!`) işareti.

## Teknolojiler

1. **HTML5 Canvas API:** Ekstra oyun motoru kurulumu olmadan 2D piksel art çizimini, karlı haritayı, çarpışmaları, minimap/radar'ı ve hareketi tarayıcıda hızlıca çalıştırmak için.

2. **Tailwind CSS (CDN):** Giriş, karakter seçimi ve oyun sonu ekranlarındaki retro arayüzü ve TR/EN butonlarını 6 saatte hızla hizalamak için.

3. **Google Fonts (`Press Start 2P`):** Retro atari havasını tek satırlık bağlantı ile tüm arayüze kazandırmak için.

## Yapım planı (5 Adım)

*İlk 3 adım tamamlandığında en küçük çalışan sürüm (imza etkileşimi + temel oyun) hazırdır.*

1. **İskelet, Karlı Mini-CS Haritası ve Radar:** *"Koyu mor (`#140A24`) arayüz, lila (`#C8A2FF`) çerçeveler ve neon yeşil (`#39FF14`) HUD içeren tek sayfalık bir HTML5 Canvas 2D oyun oluştur; içine karlı atmosferde duvar ve ev görünümlü mini Counter-Strike tarzı bir harita çiz, hafif kar yağışı ekle, `Press Start 2P` fontunu kullan ve 4 yönlü hareket ile zıplamayı çalışır hale getir. Alt kısma haritanın küçültülmüş bir radar/minimap görselini ekle."*

2. **6 Karakter Seçimi, Rastgele Dizilim ve İmza Etkileşimi:** *"Giriş ekranına 6 karakterli (Yücekurt \[dövmeli\], Aral \[top sakallı\], Duru \[sarı saçlı\], Ömer \[Amerikan futbolu ceketli\], Ali Özgür \[Puma Speedcat'li\], Beyza \[uzun kahverengi saçlı\]) bir seçim ekranı ekle. Oyuncu birini seçince diğer 5 karakter haritanın kalan yerlerine rastgele dizilsin; seçili karakter kendi özel nesnesini (futbol topu, basket topu, oje, Amerikan futbolu topu, dans objesi, purple Terea) fırlatarak düşman canını azaltsın."*

3. **Düşman NPC'ler, Radar Noktaları, Can ve Skor (MVP Tamamlandı):** *"Haritadaki diğer 5 karakterin basitçe hareket edip savaşmasını sağla ve alttaki minimap'te onları **kırmızı nokta** olarak göster. Özel nesne çarpışmalarında düşman canı azalsın, düşmanlar yenilince skor artsın ve oyuncu hasar aldıkça can barı düşüp 0 olduğunda Oyun Sonu ekranı açılsın."*

4. **Silahlar (M4/Pistol), Yumruk ve Boss (Emre Hoca) Savaşı:** *"Klavye ile M4, Pistol ve yakın temas yumruk saldırısı geçişini ekle; skor belirli bir seviyeye ulaştığında diğerlerinden daha büyük, gözlüklü ve siyah saçlı 'Emre Hoca' boss'unu arenaya çıkar. Emre Hoca oyuncuya Claude AI, Gemini ve Antigravity kapak görsellerini fırlatsın ve alttaki minimap'te **ünlem (`!`)** işareti ile görünsün."*

5. **TR/EN Dil Desteği ve Son Cila:** *"Tüm başlık, karakter açıklaması, buton ve oyun sonu metinlerini anlık değiştiren bir TR/EN dil butonu ekle; piksel art görselleri bağla ve GitHub Pages'e yüklenmeye hazır hale getir."*

## Sonra (şimdilik yapılmayacaklar)

* Çevrimiçi (multiplayer) gerçek zamanlı arkadaşlarla kapışma.

* Kalıcı liderlik tablosu / veritabanı (Firebase vb. skor kaydı).

* Gelişmiş 8-bit ses efektleri ve arka plan müziği.

* Çoklu bölüm/harita tasarımı ve karakterlerin yürüyüş için çok kareli (frame-by-frame) animasyonları.

* Mobil/dokunmatik ekran kontrolleri.