import { Module } from '../types/academy';

/**
 * Merkezi beyin, Kapı ve Köprü. Kaynak: avenoxbeyin v3.20.0
 * docs/v3/KAPI.md, docs/v3/GLOBAL-BRIDGE.md, release notes 3.19.0 ve 3.20.0.
 */
export const module9CentralBrain: Module = {
  id: 'module-9',
  number: 9,
  shortTitle: 'Merkezi Beyin: Kapı & Köprü',
  title: 'Tek beyin, birçok proje: Kapı ve Köprü',
  category: 'Çoklu Proje',
  description:
    'Kod projelerin kendi klasörlerinde kalırken tek bir kasayı hafıza olarak kullanmak: Kapı ile bağlama, Köprü ile ileri kurulum, günlük senaryolar ve sınırlar.',
  iconName: 'Network',
  lessons: [
    {
      id: 'm9-l1',
      sourceIds: ['avenox-kapi', 'avenox-bridge', 'video-237'],
      title: 'Neden merkezi beyin?',
      subtitle: 'Projeler yerinde kalır, hafıza tek yerde birikir. Bir mesajın kasaya nasıl ulaştığını adım adım izle.',
      estimatedMinutes: 12,
      difficulty: 'Orta',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Kasa (vault) tek hafızadır. Proje klasörleri ona taşınmaz veya kopyalanmaz.',
        'Kasa içinde açılan oturum Beyin’i doğrudan tanır. Kasa dışındaki proje için Kapı veya Köprü gerekir.',
        'Otomatik bağlam bir hook zinciriyle gelir: mesaj, arama, gizlilik süzgeci, bütçe, model.',
        'Kapı ve Köprü bir güvenlik duvarı değildir. Beyin’in kendi kapılarından neyin çıktığını yönetir.',
      ],
      blocks: [
        { type: 'heading', text: 'Sorun: her proje ayrı bir hafıza adası' },
        {
          type: 'paragraph',
          text: 'Videonun 17:05 “Başka klasör: köprü” bölümündeki soru şu: Beyin kasada çalışıyor, peki kodum `~/Projeler/faturam` içindeyse? Her projeye ayrı bir hafıza kurmak kararları dağıtır. Bir projede öğrendiğin “commit mesajı Türkçe olsun” kuralını öbüründe yeniden anlatırsın. Merkezi beyin fikri bunu tersine çevirir: kasa tek kalır, projeler ona bağlanır.',
        },
        {
          type: 'table',
          headers: ['Durum', 'Ne olur', 'Gereken'],
          rows: [
            ['Oturum kasa kökünde veya alt klasöründe', 'Kasanın kendi hook’ları çalışır, açılış bağlamı gelir', 'Kurulum yeterli'],
            ['Oturum kasa dışındaki bir projede', 'Kasanın hook’ları o klasörde yoktur, Beyin sessizdir', 'Kapı (önerilen) veya Köprü'],
            ['Videoda 18:02 “Hep beyin klasöründe”', 'Avenox çoğu işini kasada yürütür, projeleri ayrı klasörde tutar', 'Kişisel iş akışı, zorunluluk değil'],
          ],
          caption: 'Kasa içi ve kasa dışı oturum',
        },
        { type: 'heading', text: 'Bir mesajın yolculuğu' },
        {
          type: 'paragraph',
          text: 'Aşağıdaki simülasyon, kasa içinde açılmış bir oturumda yazdığın mesajın Beyin’den nasıl bağlam aldığını gösterir. Adımları tek tek ilerlet. Gizli notun ve geçersiz kalmış notun nerede elendiğine dikkat et.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Kapı veya Köprü ile bağlı projede fark',
          body: 'Bu mesaj başı adım (UserPromptSubmit) yalnız kasa içindeki oturumda çalışır. Kapı ve Köprü bu olayı iletmez: bağlı projede açılışta kısa bir not gelir, oturum sonunda kayıt bırakılır, arada ajan gerektiğinde `beyin.py context` ile kendisi arar.',
          verification: 'verified',
        },
        { type: 'widget', widgetId: 'hook-pipeline' },
        {
          type: 'callout',
          variant: 'info',
          title: 'Kapı bağında açılışta gelen şey kısadır',
          body: 'Kapı ile bağlı klasördeki oturum açılışta Beyin komutunu, kısa bir kayıt bırakma talimatını ve tarihi gelmiş gözden geçirme sayısını alır. Proje özeti yalnız bağlarken `preferences --project-context on` açıksa gelir. Ajanın kendi isteğiyle yaptığı arama ise bütün Beyin’i kapsar; `visibility: private` notlar yine çıkmaz.',
          verification: 'verified',
        },
        { type: 'heading', text: 'Kapı mı, Köprü mü?' },
        {
          type: 'table',
          headers: ['', 'Kapı (3.20)', 'Köprü (3.2+)'],
          rows: [
            ['Kimin için', 'Çoğu kullanıcı', 'Kendi proje köklerini elle yönetmek isteyenler'],
            ['Kurulum', '`beyin.py kapi kur` bir kez', '`beyin.py bridge --harness <istemci> --project-root <yol> --install`'],
            ['Klasör seçimi', 'Proje klasöründe “hafızamı burada kullan” → onay penceresi', 'Komutta `--project-root` ile, pencere sormaz'],
            ['Proje klasörüne yazılan', 'Hiçbir şey', 'Hiçbir şey (global istemci ayarına yazılır)'],
            ['Kaldırma', '`ayir` (tek klasör), `kapi kaldir` (hepsi)', '`bridge --harness <istemci> --uninstall`'],
            ['Desteklenen istemci', 'Claude Code, Codex, Antigravity, OpenCode', 'Aynıları ve OpenBot'],
          ],
          caption: 'Kaynak: docs/v3/KAPI.md ve GLOBAL-BRIDGE.md, V3.20.0',
        },
        {
          type: 'deep-dive',
          title: 'Köprü teknik olarak ne yapar?',
          paragraphs: [
            'Köprü, istemcinin kullanıcı düzeyindeki ayar dosyasına (ör. `~/.claude/settings.json`, `~/.codex/hooks.json`, `~/.gemini/config/hooks.json`) bir hook handler’ı ekler. Handler çalıştığı klasörün kayıtlı bir projeye ait olup olmadığına bakar; değilse sessiz kalır.',
            'Köprü SessionStart, Stop, PreCompact ve SessionEnd olaylarını iletir. UserPromptSubmit’i hiçbir zaman iletmez; yani her mesajda otomatik arama kasa içindeki gibi çalışmaz. Düzenleme araçlarındaki PostToolUse yalnız bir işaret bırakır, böylece oturum sonunda receipt hatırlatması yapılabilir.',
            'Açılış bağlamı `--context-chars` ile sınırlanır: varsayılan 1500, aralık 0–4000. Kurulum global ayarların `.bak` yedeğini alır. Global ayarlar `rollback` kapsamında değildir; köprüyü içermeyen eski bir sürüme dönmeden önce `--uninstall` çalıştırılmalıdır.',
          ],
        },
      ],
    },
    {
      id: 'm9-l2',
      sourceIds: ['avenox-kapi', 'rel-3-20'],
      title: 'Kapı ile proje bağlamak',
      subtitle: '`kapi kur`, `bagla`, onay penceresi, `durum` ve `ayir`. Simülasyonda reddedilen klasörleri de dene.',
      estimatedMinutes: 15,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        '`kapi kur` bir kez çalışır. Codex’te yeni kancaları `/hooks` ile onaylaman gerekir.',
        'Bağlama, terminalde “evet” yazarak değil, yerel onay penceresinde “Bağla” ile olur.',
        'Bağ, git deposunun köküne yapılır ve durum klasöründeki `kapi.json` içinde tek satırdır.',
        '`ayir` sonraki otomatik paylaşımı durdurur. Sohbete daha önce verilmiş metin geçmişte kalır.',
      ],
      blocks: [
        { type: 'heading', text: '1. Bir kez: Kapı’yı kur' },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: '# macOS / Linux\npython3 beyin.py kapi kur\n\n# Windows (PowerShell)\npy -3 beyin.py kapi kur\n\n# Yalnız bazı istemciler için\npython3 beyin.py kapi kur --istemci claude --istemci codex',
            explanation: 'Bulduğu istemcilere proje kökü olmayan genel köprü kancalarını ve küçük bir `beyin-bagla` skill’ini ekler. Ne yaptığını tek tek yazar.',
          },
        },
        {
          type: 'list',
          items: [
            { label: 'Skill yerleri', text: '`~/.claude/skills`, `~/.agents/skills` (Codex), `~/.gemini/config/skills` (Antigravity), `~/.config/opencode/skills`.' },
            { label: 'Sonuç kodları', text: 'Seçilen istemcilerin hepsi hazırsa 0. Bir kısmı hazırsa `partial`, hiçbiri hazır değilse `unavailable` ve 1.' },
            { label: 'Sonrası', text: 'İstemciyi yeniden başlat. Codex’te kanca özelliği açık olmalı ve yeni kancalar `/hooks` ekranında onaylanmalı.' },
          ],
        },
        { type: 'heading', text: '2. Proje klasöründe: bağla' },
        {
          type: 'paragraph',
          text: 'Proje klasöründe ajana **“hafızamı burada kullan”** de. Ajan `beyin.py bagla` komutunu çalıştırır ve bilgisayarında yerel bir pencere açılır. Pencere dört şeyi gösterir: bağlanacak klasör (git deposunun kökü, yoksa bulunduğun klasör), Beyin’deki proje adı, oturumun ne alıp ne yazacağı ve proje özeti açıksa özetin kapsamı.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Pencere açılmazsa',
          body: 'Codex sandbox’ı, uzak bağlantı veya tkinter eksikliği pencereyi engelleyebilir. Bu durumda komut bağlamaz ve kendi terminalinde çalıştıracağın tam komutu yazar. Windows’ta bu komutu PowerShell’de çalıştır. Sandbox’ı kapatmak gerekmez.',
        },
        { type: 'widget', widgetId: 'bridge-gate-sim' },
        { type: 'heading', text: '3. Ne alır, ne yazar?' },
        {
          type: 'table',
          headers: ['Yön', 'İçerik'],
          rows: [
            ['Beyin → oturum (açılış)', 'Beyin komutu, kısa kayıt talimatı, tarihi gelen gözden geçirme sayısı. Özet açıksa yalnız bu bağ altındaki son oturum özeti'],
            ['Ajanın isteğiyle', 'Beyin komutu ile arama: bütün kasa, gizli notlar hariç. Yolu bilinen not `note-read` ile okunur'],
            ['Oturum → Beyin', 'Oturum özetleri (receipt) ve ajanın kaydettiği notlar'],
            ['Proje klasörüne', 'Hiçbir şey. Git deposu temiz kalır'],
          ],
          caption: 'docs/v3/KAPI.md, “Bağlı klasördeki oturum ne alır, ne yazar”',
        },
        { type: 'heading', text: '4. Görmek ve geri almak' },
        {
          type: 'code',
          code: {
            language: 'bash',
            code: 'python3 /tam/yol/Beynim/beyin.py durum          # bu klasörün durumu\npython3 /tam/yol/Beynim/beyin.py durum --hepsi  # bütün bağlı klasörler (senin için)\npython3 /tam/yol/Beynim/beyin.py ayir           # bu klasörün bağını kaldır\npython3 /tam/yol/Beynim/beyin.py ayir "/eski/yol"  # silinmiş klasörün bağı\npython3 beyin.py kapi kaldir                    # kasada: kancalar, skill ve tüm bağlar',
          },
        },
        {
          type: 'list',
          items: [
            { label: 'Reddedilen klasörler', text: 'Ev klasörü ve üstleri, disk veya birim kökü, kasayı içeren klasör, kasanın içi, ağ sürücüsü ve exFAT gibi kalıcı kimlik vermeyen diskler, iç içe bağlar.' },
            { label: 'İç içe depo', text: 'Bağlı projenin içindeki ayrı bir git deposu (alt modül, içeri klonlanmış depo) ayrı sayılır ve bir şey almaz.' },
            { label: 'Yeni kimlik', text: 'Her bağ yeni bir proje kimliğidir. Ayırıp yeniden bağlanan klasör eski bağın özetini almaz.' },
            { label: 'Proje özeti sonradan', text: 'Bağlarken özet kapalıysa sonradan açmak bu klasöre özet göndermez. Ayır ve yeniden bağla.' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Başarı kontrolü',
          body: 'Bağladıktan sonra o klasörde yeni bir oturum aç. Ajan açılışta “Beyin bridge active” notunu görüyorsa Kapı çalışıyor. Ardından “bu projede hangi kararları almıştık?” diye sor ve dönen kaynak dosyalarının kasada olduğunu kontrol et.',
        },
      ],
    },
    {
      id: 'm9-l3',
      sourceIds: ['avenox-bridge', 'rel-3-19'],
      title: 'Köprü: ileri seviye kurulum',
      subtitle: 'Global köprüyü elle kurmak, olay matrisi, bağlam bütçesi ve kaldırma sırası.',
      estimatedMinutes: 12,
      difficulty: 'İleri',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Köprü proje kökünü komutta alır ve onay penceresi sormaz. Bu yüzden komutu bilinçli çalıştır.',
        'Köprü UserPromptSubmit’i iletmez: her mesajda arama yoktur, açılış ve kapanış vardır.',
        '3.19’dan beri ev klasörü ve disk kökleri proje kökü olarak reddedilir.',
        'Eski sürüme dönmeden önce `--uninstall`: global ayarlar rollback kapsamında değildir.',
      ],
      blocks: [
        { type: 'heading', text: 'Kurulum komutu' },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: 'python3 beyin.py bridge --harness claude --project-root "/Users/deniz/Projeler/faturam" --install\npython3 beyin.py bridge --harness codex  --project-root "/Users/deniz/Projeler/faturam" --install --context-chars 1500\n\n# Windows\npy -3 beyin.py bridge --harness antigravity --project-root "C:\\Projeler\\faturam" --install',
            explanation: '`--harness` değerleri: claude, codex, antigravity, opencode, openbot. Kurulum global ayar dosyasının `.bak` yedeğini alır.',
          },
        },
        { type: 'widget', widgetId: 'hook-timeline' },
        {
          type: 'table',
          headers: ['Konu', 'Kasa içi oturum', 'Köprülü proje'],
          rows: [
            ['Açılış bağlamı', 'Profil bütçesi (normal 5000 karakter)', '`--context-chars` (varsayılan 1500, 0–4000)'],
            ['Her mesajda arama', 'Var (UserPromptSubmit, Antigravity’de PreInvocation)', 'Yok'],
            ['Oturum sonu', 'Receipt kontrolü', 'Stop / SessionEnd iletilir, receipt hatırlatması'],
            ['Sıkıştırma öncesi', 'PreCompact (Claude, Codex)', 'PreCompact iletilir'],
          ],
          caption: 'docs/v3/GLOBAL-BRIDGE.md',
        },
        {
          type: 'callout',
          variant: 'danger',
          title: 'Penceresiz paylaşım',
          body: 'KAPI.md açıkça söyler: `bridge --install --project-root` ve istemci ayarlarını doğrudan düzenlemek onay penceresi sormaz. Kabuğu olan bir ajan bunlarla bir klasörü penceresiz paylaşıma açabilir. Ajana köprü kurdurmak yerine komutu kendin incele ve çalıştır, ya da Kapı’yı kullan.',
          verification: 'verified',
        },
        { type: 'heading', text: 'Kaldırma ve geri dönüş sırası' },
        {
          type: 'list',
          ordered: true,
          items: [
            { text: 'Her istemci için `python3 beyin.py bridge --harness <istemci> --uninstall` çalıştır. OpenBot için `--project-root` da ver.' },
            { text: 'Köprüyü içermeyen eski bir sürüme (V3.1.0 ve öncesi) dönmeden önce bunu yap. Olmayan bir betiği global hook’ta bırakmak istemci hatası üretir.' },
            { text: 'Antigravity köprüsünde 3.9.0 ve öncesine dönerken `~/.gemini/config/hooks.json` içindeki `beyin-v3-bridge` anahtarını kaldır.' },
            { text: 'Sonra `python3 beyin.py rollback`.' },
          ],
        },
        {
          type: 'deep-dive',
          title: 'Antigravity GEMINI.md işaretçisi',
          paragraphs: [
            '`--harness antigravity --install` hook kaydına ek olarak kullanıcı dizinindeki GEMINI.md dosyasına kısa bir blok yazar. 3.19.0 ile bu blok artık kasa yolunu yazmaz; yol bilgisi yalnız hook’un kendisinde kalır.',
            'Antigravity’de açılış bağlamı 3.18.0’dan beri konuşma başına bir kez gelir. Köprü de aynı davranışı verir ve iç içe ajan konuşmalarında sessiz kalır.',
          ],
        },
      ],
    },
    {
      id: 'm9-l4',
      sourceIds: ['avenox-kapi', 'avenox-move', 'video-237'],
      title: 'Günlük senaryolar ve sınırlar',
      subtitle: 'Üç proje, bir müşteri işi, bir açık kaynak SDK. Neyi bağlarsın, neyi bağlamazsın?',
      estimatedMinutes: 14,
      difficulty: 'Uygulamalı',
      verificationSummary: 'opinion',
      keyTakeaways: [
        'Müşteri veya gizlilik gerektiren projeyi bağlamadan önce paylaşımı onay penceresinde oku.',
        'Kasa ve proje ayrı git depolarıdır. Kasayı proje deposuna koyma.',
        'Proje kuralı `Kurallar.md` içindeki `[kapsam: proje]` satırıyla sınırlanır.',
        'Kapı canlı istemci oturumunda Windows ve Linux’ta henüz denenmedi.',
      ],
      blocks: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Bu ders bir uygulama önerisidir',
          body: 'Senaryolar resmî belgelerdeki kurallara dayanır ama hangi projeyi bağlayacağın senin kararındır. Etiket bu yüzden “Yorum / Öneri”.',
          verification: 'opinion',
        },
        { type: 'heading', text: 'Senaryo tablosu' },
        {
          type: 'table',
          headers: ['Proje', 'Öneri', 'Neden'],
          rows: [
            ['Kişisel web uygulaması `~/Projeler/faturam`', 'Kapı ile bağla, özet açık', 'Kararlar ve tercihler projeler arasında işine yarar'],
            ['Blog `~/Projeler/blog`', 'Kapı ile bağla', 'Yazım tarzı kuralları Beyin’den gelir'],
            ['Müşteri işi `~/Is/musteri-x`', 'Önce onay penceresini oku, özeti kapalı bağla veya hiç bağlama', 'Ajan bütün Beyin’de arayabilir; müşteri bilgisi başka projeden görünmemeli'],
            ['Klonladığın açık kaynak SDK', 'Bağlama', 'Yabancı depodaki talimat dosyaları güvenilmeyen içeriktir'],
            ['Ev klasörü veya `C:\\`', 'Bağlanamaz', 'Kapı reddeder'],
          ],
        },
        { type: 'heading', text: 'Git ve kasa birlikte' },
        {
          type: 'list',
          items: [
            { label: 'Ayrı depolar', text: 'Kapı proje klasörüne dosya yazmaz. Kasa kendi deposunda veya yedeğinde durur. Kasayı içeren bir git deposunun alt klasörleri bağlanamaz.' },
            { label: 'Çakışmalar', text: 'Kasayı iki makinede Git ile eşitliyorsan birleştirme işaretleri olan not `sync` tarafından atlanır ve `doctor` bunu söyler. Çözümü elle yap; state klasörünü eşitleme.' },
            { label: 'Taşıma', text: 'Proje klasörünü taşırsan veya yeniden klonlarsan bağ çalışmaz. Yeniden bağla. Kasayı taşırsan `kapi kur`u yeni yerden çalıştır.' },
          ],
        },
        { type: 'heading', text: 'Proje kuralları' },
        {
          type: 'code',
          code: {
            language: 'markdown',
            filename: '🏰 300-Projects/faturam/Kurallar.md',
            code: '# Faturam kuralları\n\n- [kapsam: proje] Para birimi her zaman TRY, iki ondalık.\n  **neden:** Muhasebe çıktısı ile uyum.\n- [kapsam: proje] Test verisinde gerçek müşteri adı kullanma. <!-- beyin:pin -->',
            explanation: 'Kural kapsamı proje olduğunda başka projelerin açılışına girmez. `beyin:pin` işaretli madde bütçe dolsa da kırpılmaz. Uzun gerekçeler `Kurallar-Detay.md` içine gider.',
          },
        },
        { type: 'heading', text: 'Dürüst sınırlar' },
        {
          type: 'list',
          items: [
            { text: 'Kapsam bir güvenlik duvarı değil, kaza korumasıdır. Kabuğu olan ajan kasayı doğrudan okuyabilir.' },
            { text: 'Onay penceresi tıklayanın insan olduğunu kanıtlamaz. Masaüstünü kontrol edebilen yazılım da tıklayabilir.' },
            { text: 'Açık bir konuşma, `ayir`dan önce aldığı açılış notunu tutar. OpenCode onu her turda yeniden ekler.' },
            { text: 'Aynı klasör boşaltılıp başka iş için kullanılırsa Kapı bunu fark etmez. Oturum notunun ilk satırı proje adını söyler; yanlışsa `ayir`.' },
            { text: 'Pi ve Hermes Kapı bağlarına hizmet etmez. Windows ve Linux’ta canlı istemci oturumunda denenmedi.' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Videodaki soru: büyüyünce bozulur mu?',
          body: 'Videonun 18:48 bölümü kasa büyüdükçe performansı sorar. Beyin her mesajda bütün kasayı değil, aramanın seçtiği kısa parçaları ve bütçe kadar metni gönderir. Bunu kendi kasanda `beyin.py selftest --mode context` ile ölçebilirsin. Genel bir hız garantisi yoktur.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q9-1',
      question: 'Kapı ile bağlanan proje klasörüne Beyin ne yazar?',
      options: ['`.beyin/` klasörü', 'Hiçbir şey; bağ durum klasöründeki `kapi.json` içindedir', 'Projenin köküne `AGENTS.md`'],
      correctIndex: 1,
      explanation: 'KAPI.md: “Beyin proje klasörüne hiçbir dosya yazmaz.” Bağ durum klasöründe tek satırdır.',
    },
    {
      id: 'q9-2',
      question: '`ayir` komutundan sonra ne olur?',
      options: [
        'Sohbete daha önce verilen metin de silinir',
        'Sonraki otomatik paylaşım durur; Beyin’e yazılmış kayıtlar yerinde kalır',
        'Kasa kaldırılır',
      ],
      correctIndex: 1,
      explanation: 'Daha önce sohbete giren metin konuşma geçmişinde kalır. `ayir` yeni oturumlarda ve sonraki olaylarda geçerlidir.',
    },
    {
      id: 'q9-3',
      question: 'Köprü hangi olayı hiçbir zaman iletmez?',
      options: ['SessionStart', 'UserPromptSubmit', 'Stop'],
      correctIndex: 1,
      explanation: 'Global köprü açılış, kapanış ve sıkıştırma olaylarını iletir; her mesajdaki UserPromptSubmit’i iletmez.',
    },
    {
      id: 'q9-4',
      question: 'Onay penceresi açılmıyor (Codex sandbox’ı). Doğru adım hangisi?',
      options: [
        'Sandbox’ı tamamen kapat',
        'Komutun yazdığı `bagla` komutunu kendi terminalinde çalıştır',
        'Terminalde “evet” yazarak onayla',
      ],
      correctIndex: 1,
      explanation: 'Terminalden “evet” ile bağlama yoktur. Komut, kendi terminalinde çalıştıracağın komutu yazar.',
    },
  ],
};
