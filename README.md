<<<<<<< HEAD
# İkinci Beyin Akademisi

AvenoxBeyin’i ve Codex/Claude Code/Antigravity ile ikinci beyin iş akışlarını adım adım öğreten Türkçe bir web rehberi. Kurulum adımlarını örnek verilerle prova edebilir, dersler ve testlerle ilerlemeni takip edebilirsin.

Rehberin sürüm kapsamı **AvenoxBeyin V3.20.0** ve kaynak inceleme tarihi **3 Aralık 2026**. AvenoxBeyin’in kurulum paketi ve güncel belgeleri kendi deposunda yayımlanır. [V3.20.0 sürüm notları](https://github.com/avenoxai/avenoxbeyin/releases/tag/v3.20.0) · [AvenoxBeyin deposu](https://github.com/avenoxai/avenoxbeyin)

## İçerik
- **16 modül, 41 ders.** Temeller, videolar ve sürümler, mimari, kurulum, Kurulum Lab ve sorun giderme, merkezi beyin (Kapı / Köprü), veri-çek, kalıcı öğrenme, session-writes / session-undo, paketler (Yakala, Video Motoru), model gücü ve bağlam, güvenlik ve token ekonomisi, yanılgılar.
- **17 etkileşimli bileşen.** Yeni simülasyonlar oynat / duraklat / adım / baştan al denetimi taşır ve `prefers-reduced-motion` ayarına uyar:
  - Hook hattı, Kapı / Köprü bağlama kapısı, hook zaman çizelgesi
  - veri-çek, öğrenme hattı, session-undo
  - Bağlam karşılaştırma, token bütçesi, EncodedCommand (Base64) çözücü
  - Sürüm zaman çizelgesi, Windows / macOS / Linux kurulum laboratuvarı, hata çıktısından çözüme (7 gerçek vaka)
  - Önceki 5 bileşen: mimari diyagram, klasör inceleyici, Codex hafıza simülatörü, karar yardımcısı, kurulum kontrol listesi
- Her simülasyon **örnek veriyle** çalışır. Bilgisayardaki gerçek İkinci Beyin dosyalarına dokunmaz, komut çalıştırmaz.
- **Öğrenme yolları.** Başlangıç, Orta, İleri ve Sorun giderme yolları; “Kaldığın yer” kartı.
- **Sürüm merkezi.** Kararlı, isteğe bağlı paket, deneysel, iptal edilmiş öneri ayrımı; kaynak arama ve tür filtresi.
- **Ders içi okuma ilerlemesi ve bölüm içindekiler**, `Alt + ←/→` ile ders geçişi, “İçeriğe atla” bağlantısı.
- **58 terimli sözlük**, kavram haritası, 7 video için bölüm haritası, `Ctrl+K` tam metin arama, modül testleri, `.md` dışa aktarılabilen notlar.

## Yerel veri

Uygulama ilerlemeyi, notları, test puanlarını ve tercihleri tarayıcının `localStorage` alanında `iba_*` anahtarlarıyla saklar. Notlarını `.md` dosyası olarak dışa aktarabilirsin.

## Yerel çalıştırma

Projeyi klonladıktan sonra proje klasöründe aşağıdaki komutları çalıştır. Yerel doğrulama Node.js 24 ve npm 11 ile yapıldı.

```sh
npm ci
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run typecheck` | TypeScript strict denetimi |
| `npm test` | İçerik bütünlüğü ve yardımcı fonksiyon testleri (Vitest) |
| `npm run build` | Tür denetimi + üretim derlemesi (`dist/`) |
| `npm run preview` | Derlenmiş sürümü yerelde açar |

## Proje yapısı

React, TypeScript ve Vite ile geliştirildi. Dersler, sözlük ve kaynak listeleri `src/data/` altında, arayüz ve etkileşimli simülasyonlar `src/components/` altında yer alır. `package-lock.json`, `npm ci` ile kurulacak bağımlılık sürümlerini sabitler. Yazı tiplerinin SIL Open Font License metinleri `public/fonts/` klasöründedir.

## Doğrulanamayanlar
- macOS ve Linux adımları kaynak belgelere göre yazıldı. Bu sürümde macOS veya Linux üzerinde canlı test yapılmadı.
- “Yayın Kiti” paketi V3.20.0 sürümünde veya `main` dalında doğrulanamadı. Derste bu açıkça belirtilir.
- Codex Desktop’ta otomatik hook teslimi depo belgelerinde de doğrulanmamış olarak geçer.
=======
# avenox-ikinci-beyin-ogrenme-rehberi
AvenoxBeyin’i ve Claude Code/Codex/Antigravity ile ikinci beyin iş akışlarını öğreten Türkçe, etkileşimli rehber. Adım adım kurulum, uygulamalı simülasyonlar, kavram haritası ve kısa testler içerir.
>>>>>>> 2b60a7c33213f00dd2a123231842f173a4904697
