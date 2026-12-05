import { Module } from '../types/academy';

/**
 * İsteğe bağlı paketler. Kaynaklar: docs/v3/YAKALA.md, extras/video-motoru (v3.20.0),
 * main dalındaki extras/ (3 Aralık 2026 itibarıyla yayımlanmamış), video açıklaması.
 */
export const module11Packages: Module = {
  id: 'module-11',
  number: 11,
  shortTitle: 'Paketler: Yakala, Video, Yayın',
  title: 'İsteğe bağlı paketler ve videodaki iş akışları',
  category: 'Paket Ekosistemi',
  description:
    'Yakala ve Hatırla, Video Motoru, videodaki “Yayın kiti” ve main dalındaki deneysel paketler. Hangisi kararlı, hangisi kişisel iş akışı, hangisi doğrulanamadı?',
  iconName: 'Package',
  lessons: [
    {
      id: 'm11-l1',
      sourceIds: ['avenox-release', 'video-237', 'avenox-extras-main'],
      title: 'Paket haritası: ne kararlı, ne deneysel?',
      subtitle: 'Videoda gördüğün her şey çekirdek kurulumda değildir. Önce sınıflandır.',
      estimatedMinutes: 9,
      difficulty: 'Başlangıç',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Çekirdek kurulum beş skill getirir: beyin, beyin-doktor, beyin-guncelle, beyin-kontrol, veri-cek.',
        'Yakala kurucunun içinde ama isteğe bağlıdır: `yakala kur` çalıştırmazsan hiçbir şey değişmez.',
        'Video Motoru `skill-import` ile alınır. Kurucu onu getirmez.',
        '“Yayın Kiti” adıyla bir paket depoda bulunamadı. Main dalındaki üç paket henüz kararlı sürümde yok.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Parça', 'Sınıf', 'Nasıl gelir', 'Durum (3 Aralık 2026)'],
          rows: [
            ['Çekirdek: hafıza, hook’lar, beş skill', 'Kararlı', '`install_v3.py`', 'V3.20.0'],
            ['Kapı', 'Kararlı', '`beyin.py kapi kur`', 'V3.20.0 ile geldi'],
            ['Yakala + Hatırla', 'Kararlı, isteğe bağlı', '`beyin.py yakala kur`', '3.9.0’dan beri, Hatırla 3.19.0'],
            ['Video Motoru', 'İsteğe bağlı paket', '`skill-import --source …/extras/video-motoru`', '3.14.1’den beri ZIP içinde'],
            ['Görsel Tasarım (`extras/gorsel-tasarim`)', 'Deneysel', 'Main dalı', 'Kararlı sürümde yok'],
            ['Rüya (`extras/ruya`)', 'Deneysel', 'Main dalı', 'Kararlı sürümde yok'],
            ['Kullanım Paneli (`extras/kullanim-paneli`)', 'Deneysel', 'Main dalı', 'Kararlı sürümde yok'],
            ['“Yayın Kiti”', 'Doğrulanamadı', 'Videoda anılıyor', 'Bu adla bir klasör veya sürüm notu bulunamadı'],
            ['Instagram planı, reels, fatura demoları', 'Avenox’un kişisel iş akışı', 'Kendi kasasındaki not ve skill’ler', 'Paket değil'],
            ['V4', 'İptal edilmiş öneri', 'RFC #368', '“Not planned” olarak kapatıldı'],
          ],
          caption: 'Kaynak: GitHub Releases, depo ağacı ve video açıklaması.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Videodaki “dördüncü sürüm” ifadesi',
          body: 'Video açıklaması “dördüncü sürüm (Avenox Beyin)” der. Depoda kurulan paket V3.x’tir; V4 RFC’si kendi metninde resmî bir sürüm olmadığını söyler ve kapatılmıştır. Kurulum yaparken V3.20.0 paketini indir.',
          verification: 'verified',
        },
        { type: 'widget', widgetId: 'release-timeline' },
      ],
    },
    {
      id: 'm11-l2',
      sourceIds: ['avenox-yakala', 'rel-3-19'],
      title: 'Yakala ve Hatırla',
      subtitle: 'Gördüğün yerde tek tuşla kaydet, ajan sonra işlesin. Kaydettiğini Ctrl+F ile geri getir.',
      estimatedMinutes: 12,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Kısayol: Windows `Ctrl+Alt+B`, macOS `Control+Option+B`. Linux’ta masaüstüne göre değişir.',
        'Yakalama ağa çıkmaz. Ağ yalnız `isle` adımında ve yalnız yakaladığın kaynaklar için kullanılır.',
        'Mail, pano metni ve dosya kartları `visibility: private` ile yazılır.',
        'Hatırla gizli notları da bulur ve “özel” etiketiyle gösterir. Ajanların `context` komutu gizli notları vermez.',
      ],
      blocks: [
        { type: 'heading', text: 'Kurulum' },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: 'python3 beyin.py yakala kur            # macOS / Linux\npy -3 beyin.py yakala kur              # Windows\npython3 beyin.py yakala kur --kisayol-yok          # yalnız şablon ve skill\npython3 beyin.py yakala kur --klasor "Notlar/Yakala"  # kart klasörü',
          },
        },
        {
          type: 'table',
          headers: ['', 'macOS', 'Windows', 'Linux'],
          rows: [
            ['Kısayol', '`Control+Option+B`', '`Ctrl+Alt+B`', '`Ctrl+Alt+B`, masaüstünün kısayol ayarına yazılır'],
            ['Arka plan', 'LaunchAgent', 'Oturum açılışında küçük dinleyici', 'Servis yok; KDE Plasma 6 gerçek masaüstünde denendi, GNOME yalnız birim testli'],
            ['Dosya gönderme', 'Finder’da seç, kısayola bas', 'Sağ tık › Gönder › Beyne At', '—'],
            ['Tarayıcı', 'Obsidian Web Clipper şablonu', 'Obsidian Web Clipper şablonu', 'Obsidian Web Clipper şablonu'],
          ],
          caption: 'docs/v3/YAKALA.md, V3.20.0',
        },
        { type: 'heading', text: 'Kullanım' },
        {
          type: 'list',
          ordered: true,
          items: [
            { label: 'Yakala.', text: 'Kısayola bas. Pencere neyin kaydedileceğini gösterir. İstersen tek satır “neden” yaz, Enter. Esc vazgeçer.' },
            { label: 'İşlet.', text: 'Ajanına “yakalananları işle” de. Kartlar varsayılan olarak `📥 000-Inbox/Yakala/` içindedir; aynı kaynak ikinci kez yakalanırsa aynı karta eklenir.' },
            { label: 'Hatırla.', text: 'Yakala penceresinde Ctrl+F veya `beyin.py yakala hatirla`. İki kelime yaz, seç, Kopyala. Kopya bir kayıt satırı açar: notun iç kimliği, SHA-256 özeti ve saat. Metin ve arama kelimeleri yazılmaz.' },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Hatırla’nın sınırı',
          body: 'Gizli notlar düz Markdown dosyalarıdır. Senin kullanıcınla çalışan ve dosyalara erişebilen bir program kasayı doğrudan okuyabilir. Hatırla bu erişimi ne artırır ne azaltır. Gerçek bir sınır istiyorsan kasayı o programın erişemediği bir yerde tut.',
          verification: 'verified',
        },
        {
          type: 'code',
          code: {
            language: 'text',
            filename: 'Komutlar',
            code: 'beyin.py yakala liste [--durum bekliyor|cikarildi|islendi|hata]\nbeyin.py yakala isle [ID ...] [--ses-yok] [--tekrar]\nbeyin.py yakala durum\nbeyin.py yakala kaldir   # kısayol, skill ve bildirim gider, kartlar kalır',
          },
        },
      ],
    },
    {
      id: 'm11-l3',
      sourceIds: ['avenox-video-motoru', 'rel-3-14-1', 'video-237'],
      title: 'Video Motoru',
      subtitle: 'Boş başlayan, her videoda markanı ve düzeltmelerini deftere yazan HyperFrames skill’i.',
      estimatedMinutes: 10,
      difficulty: 'İleri',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Paket hazır stil içermez. İlk videoda hiçbir şey bilmez, defter zamanla dolar.',
        'Gereksinim: Node.js 22+, FFmpeg ve ilk çağrıda internet. HyperFrames üçüncü taraf araçtır.',
        'HyperFrames kullanım sayaçları gönderir; kapatılabilir (KURULUM.md bölüm 4).',
        'Ağır medya kasaya girmez. Kasada yalnız defter Markdown dosyaları durur.',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Videonun 07:03 bölümü Video Motoru’nu, 08:20 bölümü “sesten reels: model mi, beyin mi?” sorusunu gösterir. Paketin fikri basittir: ajan her işte senin renklerini, tempoyu, beğenmediğin şeyleri ve yeniden kullanılabilir sahneleri kasadaki bir deftere yazar. Onuncu video ilkinden iyidir, çünkü defter dolmuştur. Model aynı kalsa da sonuç değişir.',
        },
        { type: 'heading', text: 'Kurulum' },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: '# Açılmış V3.20.0 paketindeki klasörü göster\npython3 beyin.py skill-import --source "/yol/beyin-v3-3.20.0/extras/video-motoru"\n\n# Sonra ajana:\n# "video motorunu kur"\n\n# Ön koşul kontrolü (ajan onay almadan kurmaz)\nnode --version\nffmpeg -version\nnpx hyperframes doctor --json',
          },
        },
        {
          type: 'table',
          headers: ['Sistem', 'Node.js', 'FFmpeg'],
          rows: [
            ['macOS (Homebrew)', '`brew install node`', '`brew install ffmpeg`'],
            ['Windows (winget)', '`winget install OpenJS.NodeJS.LTS`', '`winget install Gyan.FFmpeg`'],
            ['Linux', 'Dağıtımın paket yöneticisi veya nvm', 'Dağıtımın paket yöneticisi'],
          ],
          caption: 'extras/video-motoru/KURULUM.md',
        },
        {
          type: 'list',
          items: [
            { label: 'Defter dosyaları', text: '`Marka`, `Dersler`, `Sahne-Envanteri`, `Araclar`, `Acik-Isler`, `Referanslar`, `Kutuphane` ve video başına `KURGU-NOTU`.' },
            { label: 'Referanstan öğrenme', text: 'Beğendiğin bir videoyu ajan kare kare inceler, iyi yapan mekanizmaları adlandırır, onayladıklarını kurala çevirir.' },
            { label: 'Repo okuma', text: 'Bir GitHub reposu verdiğinde ajan onu çalıştırmadan okur ve yalnız senin seçtiklerini motora ekler.' },
            { label: 'Sahiplik', text: 'İçe aktarılan paket senindir. Beyin güncellemesi onu ezmez.' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Hata ayıklama',
          body: '`npx hyperframes doctor` her durumda 0 ile çıkar. Sonucu çıkış koduna göre değil, JSON’daki `ok` alanına ve başarısız `checks` satırlarına göre oku. Bir komut çalışmazsa `npx hyperframes <komut> --help` esastır.',
        },
      ],
    },
    {
      id: 'm11-l4',
      sourceIds: ['avenox-extras-main', 'video-237'],
      title: 'Yayın Kiti ve main dalındaki paketler',
      subtitle: 'Videoda gösterilen ama kararlı sürümde olmayan parçaları doğru etiketle.',
      estimatedMinutes: 8,
      difficulty: 'Orta',
      verificationSummary: 'unverified',
      keyTakeaways: [
        '“Yayın Kiti” adıyla bir paket 3 Aralık 2026 itibarıyla depoda doğrulanamadı.',
        'Görsel Tasarım, Rüya ve Kullanım Paneli main dalında, V3.20.0 ZIP’inde değil.',
        'Yayımlanmamış paketi kurmak için kaynak dalı kullanırsın; kararlılık garantisi yoktur.',
      ],
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Doğrulama durumu',
          body: 'Video açıklaması Video Motoru, Yakala ve Yayın Kiti’nin aynı depoda olduğunu söyler. V3.20.0 etiketinde ve main dalında “yayin” adlı bir klasör, skill veya sürüm notu bulunamadı. Videodaki 05:17 “Aynı prompt, iki kapak” ve 10:15 “Yayın kiti” bölümleri main dalındaki `extras/gorsel-tasarim` paketine benziyor; bu bir çıkarımdır, doğrulanmadı.',
          verification: 'unverified',
        },
        {
          type: 'table',
          headers: ['Paket', 'Amaç', 'Durum'],
          rows: [
            ['`extras/gorsel-tasarim`', 'Kapak ve sosyal medya görselleri için proje bazında tasarım hafızası', 'Main dalı, 1 Aralık sonrası birleştirildi'],
            ['`extras/ruya`', 'Oturum dökümlerinden onaylı hafıza bakımı önerileri', 'Main dalı'],
            ['`extras/kullanim-paneli`', 'Ham mesaj metni tutmayan yerel token ve gecikme paneli', 'Main dalı'],
          ],
          caption: 'github.com/avenoxai/avenoxbeyin/tree/main/extras',
        },
        { type: 'heading', text: 'Ne yapmalısın?' },
        {
          type: 'list',
          items: [
            { text: 'Kararlı kullanım istiyorsan bir sonraki sürüm notunu bekle. Sürüm notu paketi anıyorsa ZIP içinde gelir.' },
            { text: 'Denemek istiyorsan bir test kasasında, main dalının belirli bir commit’inden `skill-import` ile dene ve kendi gözlemini not et.' },
            { text: 'Videodaki Instagram planı ve reels sonucu Avenox’un kendi kasasındaki notlarla üretildi. Bunlar indirilebilir paketler değildir; senin kasanda benzer sonucu, kendi markan ve geri bildirimlerinle biriken notlar verir.' },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q11-1',
      question: 'Video Motoru nasıl kurulur?',
      options: ['Kurucu otomatik getirir', '`beyin.py skill-import --source …/extras/video-motoru`, sonra “video motorunu kur”', 'npm install video-motoru'],
      correctIndex: 1,
      explanation: 'Paket çekirdek kurulumun parçası değildir.',
    },
    {
      id: 'q11-2',
      question: 'Yakala yakalama sırasında ağa çıkar mı?',
      options: ['Evet, her yakalamada', 'Hayır; ağ yalnız `isle` adımında, yakalanan kaynaklar için', 'Yalnız Windows’ta'],
      correctIndex: 1,
      explanation: 'YAKALA.md “Gizlilik” bölümü.',
    },
    {
      id: 'q11-3',
      question: '“Yayın Kiti” için doğru etiket hangisi?',
      options: ['Kararlı paket', 'Videoda anılıyor, depoda bu adla doğrulanamadı', 'V4 özelliği'],
      correctIndex: 1,
      explanation: 'Doğrulanmamış bir özelliği çalışıyormuş gibi sunmamak gerekir.',
    },
  ],
};
