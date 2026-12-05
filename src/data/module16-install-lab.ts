import { Module } from '../types/academy';

/**
 * Kurulum laboratuvarı, istemci farkları, sorun giderme, güncelleme/geri alma.
 * Kaynaklar: UPDATE.md, BACKUP.md, LIVE-CLIENTS.md, QUICKSTART.md, DIS-ICERIK-GUVENLIGI.md (v3.20.0).
 */
export const module16InstallLab: Module = {
  id: 'module-16',
  number: 16,
  shortTitle: 'Kurulum Lab & Sorun Giderme',
  title: 'Kurulum laboratuvarı, istemci farkları ve sorun giderme',
  category: 'Kurulum',
  description:
    'Windows, macOS ve Linux’ta adım adım kurulum; Codex, Claude Code ve Antigravity farkları; gerçek hata çıktılarıyla sorun giderme; güncelleme, yedek ve geri dönüş.',
  iconName: 'Wrench',
  lessons: [
    {
      id: 'm16-l1',
      sourceIds: ['avenox-update', 'avenox-install', 'video-237'],
      title: 'İşletim sistemine göre kurulum',
      subtitle: 'Paket klasörü ile kasa klasörünü ayır. Sahte terminalde hatayı bilerek yap ve düzelt.',
      estimatedMinutes: 15,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Python 3.11+ gerekir. Windows’ta `py -3`, macOS ve Linux’ta `python3`.',
        'Kurucu açılmış paket klasöründe çalışır ve `--vault` ile kasayı gösterir.',
        'İlk kurulumdan sonra bütün `beyin.py` komutları kasa klasöründe çalışır.',
        'Durum klasörü kasa dışındadır: Windows `%LOCALAPPDATA%\\beyin-v3`, macOS `~/Library/Application Support/beyin-v3`, Linux `~/.local/state/beyin-v3`.',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Videonun 01:16 “Tek cümleyle kurulum” bölümünde ajana tek bir mesaj verilir: depo adresi ve “bunu bu klasöre kur”. Ajan aşağıdaki adımları senin yerine yapar. Adımları bilmek, bir şey ters gittiğinde nerede olduğunu anlamanı sağlar. İşletim sistemini üst çubuktan değiştirerek komutların farkını gör.',
        },
        { type: 'widget', widgetId: 'install-lab' },
        {
          type: 'table',
          headers: ['Adım', 'Windows (PowerShell)', 'macOS / Linux'],
          rows: [
            ['Python kontrolü', '`py -3 --version`', '`python3 --version`'],
            ['Paket doğrulama', '`Get-FileHash .\\beyin-v3-3.20.0.zip -Algorithm SHA256`', '`shasum -a 256 …` / `sha256sum …`'],
            ['Kurulum (paket klasöründe)', '`py -3 scripts/install_v3.py --vault "C:\\Notlar\\Beynim"`', '`python3 scripts/install_v3.py --vault "/tam/yol/Beynim"`'],
            ['Sağlık (kasada)', '`py -3 beyin.py doctor --human`', '`python3 beyin.py doctor --human`'],
          ],
          caption: 'docs/v3/UPDATE.md, “Git kullanmadan ilk kurulum”',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Kurulum neyi yapmaz?',
          body: 'Yeni hesap, Git, pip veya servis kurulmaz. Runtime varsayılan olarak işletim sisteminin uygulama verisi alanına, kasa dışına kurulur. İstersen `--state` ile yalnız bu uygulamaya ayrılmış başka bir dizin seçebilirsin. Updater güven kaydı üretmez; hook onayı her zaman sende kalır.',
          verification: 'verified',
        },
        {
          type: 'deep-dive',
          title: 'Windows: MSIX paketli istemciler ve bölünmüş state',
          paragraphs: [
            'İstemci MSIX paketi olarak kuruluysa Windows `%LOCALAPPDATA%` yolunu paketin kapsayıcısına (`…\\Packages\\<kimlik>\\LocalCache\\Local\\…`) yönlendirebilir. Paket içinden ve dışından çalışan süreçler farklı dizine gidebilir; hafızanın yarısı bir yanda, yarısı öbür yanda kalır.',
            '`doctor --json` bunu `state_location` altında `sibling_state_roots` ve `state_split` uyarısıyla raporlar. Çözüm `install_v3.py --state "F:\\beyin-v3-state" --plan` ile önizleyip state’i paket dışındaki sabit bir dizine taşımaktır. `update-journal.json` dosyası taşınmaz; yarım işlem varsa önce eski yerde `beyin.py recover`.',
          ],
        },
      ],
    },
    {
      id: 'm16-l2',
      sourceIds: ['avenox-clients', 'codex-hooks', 'claude-hooks', 'antigravity-rules'],
      title: 'Codex, Claude Code ve Antigravity farkları',
      subtitle: 'Hangi dosya, hangi güven adımı, hangi olaylar? Desktop ve CLI aynı şey değildir.',
      estimatedMinutes: 11,
      difficulty: 'Orta',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Klasör güveni (workspace trust) ile hook güveni ayrı onaylardır.',
        'Codex hook’ları `/hooks` ekranında onaylanmadan çalışmaz.',
        'Codex Desktop’ta otomatik hook teslimi resmî testte gerçekleşmedi; skill ve CLI yolu çalışıyor.',
        'Antigravity’de PreCompact ve SessionEnd yoktur; açılış bağlamı konuşma başına bir kez gelir.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['', 'Claude Code', 'Codex', 'Antigravity'],
          rows: [
            ['Hook dosyası (kasada)', '`.claude/settings.local.json`', '`.codex/hooks.json`', '`.agents/hooks.json`'],
            ['Değişince ne yapılır', 'Yeni oturum aç', '`/hooks` ile incele ve onayla', 'Klasör güvenini yenile'],
            ['Skill yeri', '`.claude/skills` (bağlantı)', '`.agents/skills`', '`.agents/skills`'],
            ['Her mesajda bağlam olayı', 'UserPromptSubmit', 'UserPromptSubmit', 'PreInvocation'],
            ['Sıkıştırma / oturum sonu', 'PreCompact, SessionEnd', 'PreCompact, SessionEnd', 'Yok (Stop ve CHECKPOINT)'],
            ['Hook çıktı sınırı', '10.000 karakter (Beyin 9500’de durur)', '10.000 bayt', '—'],
            ['Doğrulama notu', 'CLI canlı testte doğrulandı', 'CLI doğrulandı; Desktop otomatik hook teslimi doğrulanmadı', 'CLI 1.5.18 canlı; IDE araç adları doğrulanmadı'],
          ],
          caption: 'UPDATE.md, LIVE-CLIENTS.md, release 3.18.0 / 3.20.0',
        },
        { type: 'widget', widgetId: 'hook-timeline' },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Codex Desktop için doğru beklenti',
          body: 'LIVE-CLIENTS.md: Codex Desktop aynı runtime ve skill’leri kullanır, skill akışı çalışır; ancak resmî testte otomatik hook bağlamı teslim edilmedi ve bu “doğrulanmış Desktop hook eşdeğerliği” olarak sunulmamalı. Desktop’ta oturuma “beyin skill’ini kullan” diye başlamak güvenilir yoldur.',
          verification: 'verified',
        },
      ],
    },
    {
      id: 'm16-l3',
      sourceIds: ['avenox-update', 'avenox-dis-icerik', 'avenox-clients'],
      title: 'Sorun giderme: gerçek hata çıktıları',
      subtitle: 'Errno 2, doctor satırları, güven türleri, Base64 ekranı, sandbox, macOS’ta Vite izni, Python sürümü.',
      estimatedMinutes: 16,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Önce hangi klasörde olduğuna bak: hataların çoğu yanlış çalışma klasöründen gelir.',
        '`doctor --human` en üstte kaç şeye bakman gerektiğini söyler; bilgi satırları hata değildir.',
        'Sandbox engelinde çözüm dar bir istisnadır, sandbox’ı kapatmak değil.',
        '`node_modules` klasörünü işletim sistemleri arasında kopyalama; `npm ci` ile yeniden kur.',
      ],
      blocks: [
        { type: 'widget', widgetId: 'troubleshoot-sim' },
        { type: 'heading', text: 'Hızlı tablo' },
        {
          type: 'table',
          headers: ['Belirti', 'Muhtemel neden', 'Güvenli çözüm'],
          rows: [
            ['`[Errno 2] … install_v3.py`', 'Komut kasa klasöründe çalıştı', 'Açılmış paket klasörüne geç, `--vault` ile kasayı ver'],
            ['`doctor`: “Hiç oturum gözlenmemiş istemciler”', 'O istemciyi henüz kullanmadın', 'Bilgi satırı; eylem gerekmez'],
            ['Klasöre güvendim, bağlam yok', 'Hook onayı eksik', 'Codex `/hooks`, Claude yeni oturum, Antigravity klasör güveni'],
            ['Onay ekranında okunmaz Base64', 'Beyin’in EncodedCommand biçimi', 'Çöz, oku; beklenmeyen bir şey varsa onaylama'],
            ['Codex Desktop’ta açılış bağlamı yok', 'Desktop hook teslimi doğrulanmadı', 'Skill ile manuel akış; CLI ile karşılaştır'],
            ['State dizinine yazma reddedildi', 'Sandbox kasa dışını engelliyor', 'Kendi terminalinde çalıştır veya yalnız bu komuta izin ver'],
            ['macOS: `vite: Permission denied`', 'Windows’tan kopyalanmış `node_modules`', '`rm -rf node_modules && npm ci`'],
            ['`py` bulunamadı / Python 3.10', 'Python eksik veya eski', 'Python 3.11+ kur, yeni terminal aç'],
            ['`update` kesildi', 'Yarım işlem günlüğü', '`beyin.py recover`, sonra `doctor`'],
          ],
        },
        {
          type: 'callout',
          variant: 'danger',
          title: 'Önerilmeyen “çözümler”',
          body: 'Güvenlik onaylarını kapatmak, `bypassPermissions` gibi hiç sormayan modlar, sandbox’ı topyekûn devre dışı bırakmak, `sudo npm`, `chmod -R 777` veya kurucunun sürüm kontrolünü atlatmak sorunu çözmez; yeni sorunlar açar.',
        },
      ],
    },
    {
      id: 'm16-l4',
      sourceIds: ['avenox-update', 'avenox-backup', 'rel-3-16'],
      title: 'Güncelleme, yedek ve geri dönüş',
      subtitle: '`update --plan` ile önizle, yedeği geri yükleyerek dene, gerekirse `rollback` veya `recover`.',
      estimatedMinutes: 13,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        '`update --check` vault’u değiştirmez; `update --plan` hangi dosyaların değişeceğini ve hangi hook’ların onay isteyeceğini gösterir.',
        'Eski paketle downgrade yapılmaz; geri dönüş `rollback` ile olur.',
        'Kesilen işlemde `beyin.py recover`, sonra `doctor`.',
        'Aynı diskteki kopya yedek değildir. Yedeği geri yükleyerek dene.',
      ],
      blocks: [
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: 'python3 beyin.py doctor --human\npython3 beyin.py update --check          # incele, değiştirme\npython3 beyin.py update --plan           # değişecek dosyalar + onay gerektiren hook’lar\npython3 beyin.py update                  # uygula\n\n# Sorun olursa\npython3 beyin.py recover                 # yarım kalan işlemi tamamla\npython3 beyin.py rollback                # son sistem işleminin yedeğini geri getir\n\n# Çevrimdışı\npython3 beyin.py update --package /yol/beyin-v3-3.20.0.zip',
          },
        },
        {
          type: 'list',
          items: [
            { label: '`trust_review_required: true`', text: '`trust_review_files` hangi hook dosyalarının değiştiğini söyler. Yalnız o istemcilerin onay adımını yap.' },
            { label: 'Çakışma', text: 'Kurucu çakışan bütün dosyaları tek seferde gösterir ve durur. `content differs` gerçek bir düzenleme, `deleted` silinmiş dosyadır. Yalnız satır sonu (CRLF) farkı çakışma sayılmaz.' },
            { label: 'Kendi skill eklerin', text: '`.agents/skills-local/` güncelleme ve geri almada korunur.' },
            { label: 'Global köprü', text: 'Köprüyü içermeyen eski sürüme dönmeden önce `bridge --harness … --uninstall`. Kapı kullandıysan önce `kapi kaldir`.' },
            { label: 'Rollback kapsamı', text: 'Bütün kasa geçmişini geri almaz. Sonradan eklediğin kullanıcı notları silinmez.' },
          ],
        },
        { type: 'heading', text: 'Güncellemeden sonra doğrulama' },
        {
          type: 'list',
          ordered: true,
          items: [
            { text: '`doctor --human` en üst satırı “Her şey yolunda” veya yalnız beklenen onay maddeleri.' },
            { text: 'Değişen hook dosyaları için istemcide onay, ardından yeni oturum.' },
            { text: 'Manuel test: bilinen bir notu kaynağıyla sor.' },
            { text: 'Otomatik test: ipucu vermeden ilk cevapta açılış bağlamı geliyor mu?' },
          ],
        },
        { type: 'heading', text: 'Yedek' },
        {
          type: 'table',
          headers: ['Yol', 'Adımlar', 'Dikkat'],
          rows: [
            ['Tarihli klasör veya ZIP', 'Yazıcılar bitince kasayı başka diske kopyala (ör. `Beyin-2026-12-03.zip`), gizli dosyaları da al', '`.beyin-note-write/` işlem yedeklerini taşınabilir yedeğe ekleme'],
            ['Özel Git deposu', 'Private depo, önerilen `.gitignore`, dosyaları tek tek seç, commit, push, ayrı klasöre clone alarak dene', 'Sırlar geçmişte kalır; private depo şifreleme değildir'],
            ['State dizini', 'Canlı cihazlar arasında eşitleme; gerekiyorsa yazıcılar dururken ayrı özel kopya', 'Yeni cihazda kurulum + `sync` notları yeniden indeksler'],
          ],
          caption: 'docs/v3/BACKUP.md',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Doctor yedeği doğrulamaz',
          body: '`doctor` yalnız yerel Git yapılandırmasında bir uzak adres olup olmadığını söyler. Ulaşılabilirlik, son push veya kurtarılabilirlik doğrulanmaz; `backup_verified` bu yüzden `false` kalır. Otomatik yedekleme veya `backup` komutu yoktur.',
          verification: 'verified',
        },
      ],
    },
    {
      id: 'm16-l5',
      sourceIds: ['avenox-clients', 'avenox-runtime'],
      title: 'Manuel hafıza testi ve otomatik hook testi',
      subtitle: 'İki test iki ayrı şeyi kanıtlar. İkisini ayrı yap, sonuçları ayrı yaz.',
      estimatedMinutes: 9,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Manuel test skill ve CLI’nin çalıştığını kanıtlar: ajan istendiğinde kasaya yazar ve kasadan okur.',
        'Otomatik test hook’ların çalıştığını kanıtlar: sen bir şey demeden ilgili bağlam gelir.',
        'Manuel test geçip otomatik test kalırsa sorun hook onayında veya istemci tarafındadır.',
        'Testte gerçek kişisel bilgi değil, benzersiz sentetik bir kelime kullan.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['', 'Manuel hafıza testi', 'Otomatik hook testi'],
          rows: [
            ['Ne kanıtlar', 'Skill + CLI yolu', 'SessionStart / UserPromptSubmit hook teslimi'],
            ['Nasıl', '“beyin skill’ini kullan: ‘mor-zeplin-42’ kod adlı test kararını kaydet”. Yeni oturumda: “beyin skill’iyle mor-zeplin kararını bul”', 'Yeni oturumda hiçbir şey anmadan: “dün hangi test kararını kaydettik?”'],
            ['Geçti sayılır', 'Ajan kaynak notun yolunu gösterir', 'Ajan araç çağırmadan, açılış/mesaj bağlamından cevap verir'],
            ['Kalırsa', 'Kasa, Python, `doctor`', 'Hook onayı (Codex `/hooks`), yeni oturum, istemci türü (Desktop)'],
          ],
        },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe, testten sonra',
            code: 'python3 beyin.py context "mor-zeplin-42"\npython3 beyin.py doctor --human   # gözlenen oturum satırı istemciyi gösteriyor mu?',
          },
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Sonucu not et',
          body: 'Örnek: “Codex CLI: manuel ✓, otomatik ✓. Codex Desktop: manuel ✓, otomatik ✗ (beklenen, resmî olarak doğrulanmamış). Claude Code: manuel ✓, otomatik ✓.” Böylece sonraki güncellemede neyin değiştiğini görürsün.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q16-1',
      question: '`[Errno 2] … install_v3.py` hatasının en sık nedeni?',
      options: ['Python bozuk', 'Komut paket klasörü yerine kasa klasöründe çalıştırıldı', 'İnternet yok'],
      correctIndex: 1,
      explanation: 'Göreli yol bulunduğun klasöre göre aranır.',
    },
    {
      id: 'q16-2',
      question: 'Güncellemeden önce hangi dosyaların değişeceğini nasıl görürsün?',
      options: ['`beyin.py update --plan`', '`beyin.py rollback`', '`beyin.py sync`'],
      correctIndex: 0,
      explanation: '3.16.0 ile gelen önizleme; kasa ve state üzerinde yazma yapmaz.',
    },
    {
      id: 'q16-3',
      question: 'Manuel test geçti, otomatik test kaldı. İlk bakılacak yer?',
      options: ['Kasayı silip yeniden kurmak', 'Hook onayı ve yeni oturum; istemci Desktop mı CLI mı', 'Model değiştirmek'],
      correctIndex: 1,
      explanation: 'Manuel test skill ve CLI’yi kanıtladı; sorun hook teslimindedir.',
    },
    {
      id: 'q16-4',
      question: 'Projeyi Windows’tan macOS’a taşıdın ve Vite “Permission denied” verdi. Doğru adım?',
      options: ['`sudo npm run dev`', '`rm -rf node_modules && npm ci`', '`chmod -R 777 .`'],
      correctIndex: 1,
      explanation: 'İşletim sistemine özel ikililer yeniden indirilmelidir.',
    },
  ],
};
