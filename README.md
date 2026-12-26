# xahke.github.io

Xahke games — official website and support.

Muhammed Berkin Karaca'nın bağımsız oyun geliştirici sitesi. Düz HTML ve CSS;
framework, bundler, npm bağımlılığı ve arka uç yok; tek küçük betik
`assets/js/site.js`. Harici font, analitik, reklam, takip pikseli, çerez banner'ı
ve iletişim formu da yok — depodaki yerel dosyalar yeterli.

Planlanan adres: <https://xahke.github.io>

## Yerel önizleme

Sayfalar kök göreli yollar kullanıyor (`/assets/css/site.css`), bu yüzden
`index.html` dosyasını doğrudan çift tıklayarak açmak yeterli değil — stiller ve
görseller yüklenmez. Depo kökünde bir HTTP sunucusu çalıştır:

```sh
# Python 3 (kurulum gerekmez)
python -m http.server 8000
```

```sh
# ya da Node
npx --yes serve . -l 8000
```

Sonra tarayıcıda:

| Sayfa | Adres |
|---|---|
| Ana sayfa (EN) | <http://localhost:8000/> |
| Ana sayfa (TR) | <http://localhost:8000/tr/> |
| Granny's Food Truck (EN) | <http://localhost:8000/grannys-food-truck/> |
| Granny's Food Truck (TR) | <http://localhost:8000/tr/grannys-food-truck/> |
| Hurda Efsane / Junk Legend (EN) | <http://localhost:8000/hurda-efsane/> |
| Hurda Efsane (TR) | <http://localhost:8000/tr/hurda-efsane/> |
| Pro Football Agency (EN) | <http://localhost:8000/pro-football-agent/> |
| Pro Football Agency (TR) | <http://localhost:8000/tr/pro-football-agent/> |
| Gizlilik metni (EN) | <http://localhost:8000/privacy/pro-football-agent/en.html> |
| Gizlilik metni (TR) | <http://localhost:8000/privacy/pro-football-agent/tr.html> |

Durdurmak için `Ctrl+C`.

## Yapı

```
index.html                          İngilizce ana sayfa
tr/index.html                       Türkçe ana sayfa
grannys-food-truck/index.html       Oyun tanıtımı (EN)
tr/grannys-food-truck/index.html    Oyun tanıtımı (TR)
pro-football-agent/index.html       Oyun tanıtımı (EN)
tr/pro-football-agent/index.html    Oyun tanıtımı (TR)
hurda-efsane/index.html             Oyun tanıtımı (EN, Junk Legend)
tr/hurda-efsane/index.html          Oyun tanıtımı (TR)
privacy/hurda-efsane/{en,tr}.html   Gizlilik metni (EN, TR)
privacy/pro-football-agent/en.html  Gizlilik metni (EN)
privacy/pro-football-agent/tr.html  Gizlilik metni (TR)
assets/css/site.css                 Sitenin tek stil dosyası
assets/js/site.js                   Kapı geçişi, mini oyunlar, büyük görsel, video
assets/img/sahne/                   Kapı sahneleri, mini oyun parçaları, özellik ikonları
assets/img/                         İkonlar ve görseller (oyun depolarından üretildi)
assets/fonts/                       Barlow Condensed, Nunito ve DynaPuff (hepsi SIL OFL)
_planning/                          Çalışma notları — sitede bağlantısı yok ama
                                    yayımlanıyor; aşağıya bak
.nojekyll                           Jekyll devre dışı
```

### Tasarım: üç kapı

Her oyun bir kapı. Ana sayfada kapılar yan yana (telefonda alt alta) duruyor;
tıklanan kapı ekranı kaplıyor ve oyunun sayfası aynı sahneyle açılıyor. Sahne
HTML'i ana sayfada, oyun sayfasının girişinde ve "Diğer oyunlar" bölümünde aynı;
birini değiştirirsen hepsini değiştir. Oyun renkleri ve başlık fontu `site.css`
içindeki `.g` (Granny's), `.h` (Hurda Efsane) ve `.f` (Pro Football) sınıflarında.

Her oyun sayfasında oyundan küçük bir parça oynanıyor: burger tezgâhı, araba
yıkama, maaş pazarlığı. JavaScript kapalıyken kapılar düz bağlantı olarak çalışır.
Cihazda "hareketi azalt" açıksa animasyonlar kapanır. Hiçbir şey kaydedilmez.

`assets/img/sahne/` içindekiler oyunların kendi çizimlerinden küçültüldü.
`pasli.webp`, `temiz.webp` üzerine betikle pas ve çamur eklenerek üretildi.

### Görseller

`assets/img/` içindeki üç PNG, `FootballAgent_Mobile` deposundaki
`store-assets/google-play/icon-512.png` dosyasından ölçeklendirildi. Kaynak
dosyaya dokunulmadı. 6 MB'lik `store-assets/source/pro-football-agent-icon-master.png`
siteye hiç kopyalanmadı — sayfaya yüklenmesi gereksiz olurdu.

Yeniden üretmek için depo kökünde (Pillow gerekiyor):

```sh
python - <<'PY'
from PIL import Image
src = r"..\FootballAgent_Mobile\store-assets\google-play\icon-512.png"
im = Image.open(src).convert("RGB")
for size, name in [(256, "pro-football-agent-icon-256.png"),
                   (96,  "pro-football-agent-icon-96.png"),
                   (32,  "favicon-32.png")]:
    im.resize((size, size), Image.LANCZOS).save("assets/img/" + name, optimize=True)
PY
```

Pro Football Agency'nin ekran görüntüsü henüz yok; sahte oyun ekranı üretilmedi.

### Granny's Food Truck görselleri

`assets/img/grannys-food-truck/` altındakiler `FastFoodMobile` deposunun
`Store/` klasöründen üretildi (kaynağa dokunulmadı):

| Dosya | Kaynak |
|---|---|
| `icon-256.png`, `icon-180.png` | `Store/play-icon-512.png`, ölçeklendi |
| `feature-{en,tr}.jpg` | `Store/feature/feature_{en,tr}.png` (1024×500, JPEG); sayfadaki afiş ve Open Graph / Twitter kart görseli |
| `screens/*_{en,tr}.webp` | `Store/screens/<dil>/framed/` (Play'deki 8 yazılı ekran görüntüsü), 720×1280 WebP |
| `trailer-poster-{en,tr}.webp` | `Store/video/final/GrannysFoodTruck_Promo_{EN,TR}.mp4` videosunun 1,2. saniyesi, 540×960 WebP |

`assets/fonts/dynapuff-bold.woff`: oyunun fontu DynaPuff Bold
(`Assets/_Project/Art/Fonts/DynaPuff-Bold.ttf`), Latin ve Türkçe harflere
indirilmiş alt küme. Lisansı yanında (`DynaPuff-OFL.txt`). Granny's Food Truck
başlıklarında (`.g`) kullanılıyor.

`assets/img/google-play-badge-{en,tr}.png`: Google'ın resmî "Google Play'den
alın" rozetleri (`play.google.com/intl/en_us/badges/static/images/badges/<dil>_badge_web_generic.png`).
Yalnızca dosyanın saydam kenarı kırpıldı; rozetin kendisine dokunulmadı. Google'ın
kuralları: boy en az 28 px, dört yanda rozet boyunun dörtte biri kadar boşluk,
renk ve oran değişmez, Türkçe sayfada Türkçe rozet.

### Hurda Efsane görselleri

`assets/img/hurda-efsane/` altındakiler oyunun mağaza görsellerinden küçültüldü:
sekiz yazılı ekran görüntüsü 720×1440 WebP, 1024×500 afiş WebP (sayfada) ve JPEG
(Open Graph / Twitter kartında), 512'lik ikondan 256, 192 ve 180 px.
`assets/fonts/nunito-regular.woff` oyunun fontunun Latin ve Türkçe harflere
indirilmiş alt kümesi; lisansı yanında (`Nunito-OFL.txt`). Bütün sitenin gövde
yazısı ve Hurda Efsane başlıkları bununla.

Oyun henüz yayında değil: sayfalarda "Yakında / Coming soon" yazıyor, Play
bağlantısı ve rozeti yok. Yayımlandığında iki oyun sayfası, iki ana sayfa kartı
ve gizlilik metinlerindeki "Uygulamanın durumu" satırı birlikte güncellenecek.

### Tanıtım videosu

Sayfa açılınca YouTube'dan hiçbir şey yüklenmiyor: yerel bir kapak görseli ve
oynat düğmesi duruyor. Oynat'a basılınca `youtube-nocookie.com` oynatıcısı yerine
geçiyor; JavaScript kapalıysa bağlantı videoyu YouTube'da açıyor. Video kimlikleri
sayfalarda `data-yt` özelliğinde (EN `V7FCgEAMjwU`, TR `VS7OXngdl4s`).

## Yayınlama

Site GitHub Pages ile yayımlanacak; ayrı bir derleme adımı yok, depodaki dosyalar
olduğu gibi sunuluyor.

1. Değişiklikleri `main` dalına al ve `origin`'e gönder.
2. GitHub'da **Settings → Pages** bölümünde kaynağı `main` dalı ve `/` (kök)
   olarak seç.
3. Birkaç dakika içinde site <https://xahke.github.io> adresinde yayına girer.

`.nojekyll` dosyası Jekyll'i devre dışı bırakıyor: dosyalar hiçbir işlemden
geçmeden sunuluyor ve alt çizgiyle başlayan klasörler de yayımlanıyor.

## `_planning/` herkese açık

`.nojekyll` yüzünden `_planning/` de yayımlanıyor:
`https://xahke.github.io/_planning/README.md` gibi adresler yayına girdikten sonra
okunabilir olacak. Bu klasörde mağaza metni taslakları, kaynak inceleme notu ve
yayın öncesi kalan işler duruyor. **Buraya gizli hiçbir şey konmayacak** — keystore
parolası, AdMob yayıncı kimliği, Play Console ekran görüntüsü, API anahtarı yok.

## `app-ads.txt`

Site kökünde, `https://xahke.github.io/app-ads.txt` adresinden düz metin olarak
yayında. İçindeki satır AdMob arayüzünden aynen kopyalandı; elle yazılmadı.

## Gizlilik metinleri

`privacy/pro-football-agent/` altındaki iki sayfa, Google Play'de yayındaki
Pro Football Agency'nin kaynak kodu incelenerek yazıldı; varsayımla doldurulmadı.
Reklam (AdMob ve UMP rıza akışı, ödüllü reklam, on haftada bir tam ekran reklam),
açılışta sorulan doğum yılı, Google Play satın almaları, puanlama penceresi,
yedekleme, silme ve saklama bölümleri güncel. Uygulamanın reklam ya da satın alma
davranışı değiştiğinde iki dildeki metin, o sürüm yayımlanmadan önce birlikte
güncelleniyor.

`privacy/hurda-efsane/` altındaki metin, 1.1.0 paketinin manifesti ve kaynak kodu
incelenerek yazıldı: internet izni, reklam, satın alma ve analiz kitaplığı yok;
tek cihaz izni titreşim. Manifestte `allowBackup` yazmadığı için Android'in
varsayılanı (açık) geçerli; metin bu yüzden Google yedeğini ayrıca anlatıyor.

## Destek

<xahkeee@gmail.com>
