import { Module } from '../types/academy';

/**
 * Güvenlik, gizlilik ve token ekonomisi. Kaynaklar: DIS-ICERIK-GUVENLIGI.md, PREFERENCES.md,
 * beyin_v3_preferences.py, release 3.7/3.18/3.19/3.20, UPDATE.md (SHA-256).
 */
export const module15Security: Module = {
  id: 'module-15',
  number: 15,
  shortTitle: 'Güvenlik, Gizlilik & Token',
  title: 'Güvenlik katmanları, gizli değerler ve token ekonomisi',
  category: 'Güvenlik',
  description:
    'Gizli değer süzgeci ve gizli notlar, sandbox ile hook ilişkisi, Base64 EncodedCommand’ı okumak, SHA-256 doğrulaması, ekonomik mod ve bağlam bütçeleri.',
  iconName: 'ShieldCheck',
  lessons: [
    {
      id: 'm15-l1',
      sourceIds: ['avenox-dis-icerik', 'rel-3-19', 'rel-3-20'],
      title: 'Gizlilik katmanları',
      subtitle: 'Beyin neyi korur, istemci neyi korur, hangisi yalnızca bir yönergedir?',
      estimatedMinutes: 13,
      difficulty: 'Orta',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Beyin bir hafıza katmanıdır. Web erişimi, izinler ve sandbox istemcinin işidir.',
        '`private: true`, `gizli: evet`, `tags: [private]` notu gerçekten gizli yapar (3.19).',
        'Gizli değer süzgeci isteğe bağlıdır (`preferences --secret-filter on`, varsayılan kapalı). Kasa dışından gelen yazımlar ise her zaman denetlenir ve sır içeriyorsa reddedilir.',
        'Hook’lar sandbox dışında çalışır. Sandbox ajanın komutlarını sınırlar, Beyin’in oturum hook’larını değil.',
      ],
      blocks: [
        { type: 'heading', text: 'Kim neyi korur?' },
        {
          type: 'table',
          headers: ['Katman', 'Kimin', 'Ne yapar', 'Ne yapmaz'],
          rows: [
            ['Görünürlük (`visibility: private`)', 'Beyin', 'Notu `context`, hook ve CLI çıktısından çıkarır', 'Dosyayı şifrelemez; buluta veya Git’e gitmesini engellemez'],
            ['Gizli değer süzgeci (isteğe bağlı)', 'Beyin', 'Açıksa receipt, not ve görev metnindeki erişim anahtarı biçimlerini `[REDACTED]` yapar', 'Varsayılan kapalı; notun içine elle yazdığın sırrı güvenli yapmaz'],
            ['Güvenilmeyen veri yönergesi', 'Beyin (AGENTS.md bloğu)', 'Web sayfası, Yakala kartı, veri-çek cevabını veri olarak işaretler', 'Teknik bir duvar değildir'],
            ['İzin modu', 'İstemci', 'Komut, düzenleme ve web erişiminden önce sorar', '`bypassPermissions` ile hiç sormaz; kullanma'],
            ['Sandbox', 'İstemci', 'Ajanın komutlarını işletim sistemi düzeyinde sınırlar', 'Hook’ları sınırlamaz; Windows’ta Claude Code sandbox’ı doğrudan çalışmaz'],
          ],
          caption: 'docs/v3/DIS-ICERIK-GUVENLIGI.md',
        },
        {
          type: 'callout',
          variant: 'danger',
          title: 'Bir sır kasaya girdiyse',
          body: 'Önce anahtarı iptal et veya değiştir. Sonra kopyaları (yedek, Git geçmişi, eşitleme klasörü) değerlendir. Maskelemek sızan değeri geçersiz kılmaz.',
        },
        { type: 'heading', text: 'Gizli değer süzgeci nasıl davranır?' },
        {
          type: 'code',
          code: {
            language: 'bash',
            code: 'python3 beyin.py preferences --secret-filter on   # aç (varsayılan kapalı)\npython3 beyin.py preferences --secret-filter off  # kapat',
            explanation: 'Profil değişikliği bu tercihi değiştirmez. Tercih kapalıyken bile kasa dışındaki bir çalışma klasöründen (Köprü, Kapı) gelen not ve receipt yazımları denetlenir; tanınan bir sır varsa komut hiçbir şey yazmadan `OutsideSecretRefused` ile reddedilir.',
          },
        },
        {
          type: 'list',
          items: [
            { text: 'Süzgeç açıkken bir değer ya bütünüyle maskelenir ya da metin olduğu gibi kalır; yarım maskeleme olmaz (3.18).' },
            { text: '`GITHUB_TOKEN` gibi yalnız büyük harf, rakam ve alt çizgiden oluşan değişken adları metin olarak kalır.' },
            { text: '`password:` veya `Token:` etiketinden hemen sonra gelen, boşluksuz ve en az 8 karakterlik satır içi kod değer sayılır ve maskelenir.' },
            { text: 'Tırnaksız değer virgülde, noktalı virgülde veya backtick’te biter. Bu karakterleri içeren parolayı tırnak içine yaz.' },
            { text: '3.20: daha fazla sağlayıcı biçimi, komut satırı bayraklarındaki değerler ve Azure bağlantı dizeleri (imza maskelenir, bağlantının geri kalanı korunur).' },
          ],
        },
        { type: 'heading', text: 'Sandbox ve Beyin’in durum klasörü' },
        {
          type: 'paragraph',
          text: 'Claude Code sandbox’ı komutların yazmasını kasayla sınırlar. Beyin’in indeks ve kayıtları ise kasa dışındaki durum klasöründedir. Bu yüzden ajanın çalıştırdığı `beyin.py` komutları oraya yazamayabilir. Çözüm sandbox’ı kapatmak değil, dar bir istisnadır: komutu kendi terminalinde çalıştırmak, o tek komuta onay vermek veya yalnız durum klasörünü yazma izinli yollara eklemek.',
        },
        {
          type: 'code',
          code: {
            language: 'json',
            filename: '~/.claude/settings.json (yalnız sandbox kısmı, macOS örneği)',
            code: '{\n  "sandbox": {\n    "enabled": true,\n    "filesystem": {\n      "allowWrite": ["~/Library/Application Support/beyin-v3"]\n    }\n  }\n}',
            explanation: 'Linux’ta `~/.local/state/beyin-v3`. Kendi yolun için `beyin.py doctor --json` çıktısında `state_location.effective_state` alanına bak. Dosya zaten varsa yalnız ilgili kısmı ekle.',
          },
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'update ve rollback',
          body: '`beyin.py update` ve `rollback` kasadaki `.claude/settings.local.json` ve `.claude/skills/` yollarına da yazabilir. Bunlar korumalı yollardır; bu iki komutu kendin normal bir terminalden çalıştır.',
          verification: 'verified',
        },
      ],
    },
    {
      id: 'm15-l2',
      sourceIds: ['avenox-update', 'avenox-release'],
      title: 'EncodedCommand ve SHA-256',
      subtitle: 'Hook onay ekranındaki Base64 komutunu çöz ve oku. İndirdiğin paketi doğrula.',
      estimatedMinutes: 12,
      difficulty: 'Uygulamalı',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Windows’ta Beyin hook komutlarını tırnak sorunlarından kaçınmak için UTF-16LE Base64 olarak kodlar.',
        'Onaylamadan önce çöz ve oku. Beklenen içerik: python, beyin hook betiği, olay adı.',
        'İndirme, gizli pencere, yürütme politikası değişikliği veya iç içe kodlama görürsen onaylama.',
        'SHA-256 eşleşmesi paketin bozulmadığını gösterir; kaynağa güven ayrı bir karardır.',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Codex’in `/hooks` ekranında `powershell -NoProfile -EncodedCommand JgAgACcA…` gibi okunmaz bir satır görebilirsin. Beyin, `& \'python\' \'hook.py\' \'SessionStart\'; exit $LASTEXITCODE` biçimindeki komutu UTF-16LE Base64 ile kodlar; böylece boşluklu yollar ve tırnaklar bozulmaz. Okunmaz olması zararlı olduğu anlamına gelmez, ama okumadan onaylamak da doğru değildir.',
        },
        { type: 'widget', widgetId: 'encoded-command' },
        {
          type: 'code',
          code: {
            language: 'powershell',
            filename: 'Kendi PowerShell’inde çöz (çalıştırmaz, yalnız gösterir)',
            code: "[Text.Encoding]::Unicode.GetString([Convert]::FromBase64String('BURAYA_BASE64'))",
          },
        },
        { type: 'heading', text: 'Paket doğrulama' },
        {
          type: 'table',
          headers: ['Sistem', 'Komut'],
          rows: [
            ['Windows', '`Get-FileHash .\\beyin-v3-3.20.0.zip -Algorithm SHA256`'],
            ['macOS', '`shasum -a 256 beyin-v3-3.20.0.zip`'],
            ['Linux', '`sha256sum beyin-v3-3.20.0.zip`'],
          ],
          caption: 'Sonucu Releases sayfasındaki `.sha256` dosyasıyla karakter karakter karşılaştır.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '“Source code (zip)” ürün paketi değildir',
          body: 'GitHub’ın otomatik kaynak arşivi ile `beyin-v3-X.Y.Z.zip` farklıdır. Kurucu ürün paketini bekler. `update --check` resmî stable release’i inceler ve paketi geçici alanda doğrular; preview veya üçüncü taraf kaynak otomatik seçilmez.',
          verification: 'verified',
        },
      ],
    },
    {
      id: 'm15-l3',
      sourceIds: ['avenox-preferences', 'rel-3-18', 'avenox-clients'],
      title: 'Token ekonomisi: profiller ve bütçeler',
      subtitle: 'Normal, ekonomik ve manuel profil. Açılış bağlamı, mesaj başı bağlam ve istemci sınırları.',
      estimatedMinutes: 13,
      difficulty: 'İleri',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Normal profil: her mesajda bağlam (`turn`), 5000 karakter. Ekonomik: yalnız oturum başında (`session`), 2000 karakter, 15 dakikada bir eşitleme.',
        'Manuel profil otomatik eşitlemeyi ve bağlamı kapatır; skill ve CLI yine çalışır.',
        'Claude Code 10.000 karakteri aşan hook çıktısını dosyaya taşır; Beyin 9500’de durur. Codex sınırı 10.000 bayt.',
        'Videodaki “not çoğalınca token patlar mı?” sorusunun cevabı: hayır, bütçe sabittir; kasa büyüse de gönderilen metin bütçeyle sınırlıdır.',
      ],
      blocks: [
        {
          type: 'table',
          headers: ['Profil', '`auto_sync`', 'Aralık', '`context_mode`', '`context_chars`'],
          rows: [
            ['normal', 'açık', 'her olayda', 'turn', '5000'],
            ['economical', 'açık', '15 dk', 'session', '2000'],
            ['manual', 'kapalı', '15 dk', 'off', '2000'],
          ],
          caption: 'beyin_v3_preferences.py, V3.20.0',
        },
        {
          type: 'code',
          code: {
            language: 'bash',
            code: 'python3 beyin.py preferences --profile economical\npython3 beyin.py preferences            # argümansız: ayarları okur\npython3 beyin.py preferences --human',
            explanation: 'Profil adları normal / economical / manual. Tek bir alanı değiştirmek için ilgili bayrak kullanılır; ayrıntı PREFERENCES.md.',
          },
        },
        { type: 'widget', widgetId: 'token-budget' },
        { type: 'widget', widgetId: 'hook-timeline' },
        {
          type: 'list',
          items: [
            { label: 'Kural payı', text: 'Kurallar açılış bütçesinin en fazla yarısını kullanır. `doctor` kırpılan kuralları ve `Kurallar-Detay.md` yolunu söyler.' },
            { label: 'Tekrar önleme', text: 'Aynı oturumda aynı notu yeniden göndermeyen mod 3.11.0 ile geldi. Antigravity’de açılış bağlamı konuşma başına bir kez (3.18.0).' },
            { label: 'Onay mesajları', text: 'Yalnız “evet”, “tamam, devam” gibi sözcüklerden oluşan mesaj bağlam eklemez.' },
            { label: 'Uzun yapıştırma', text: '1500 karakteri aşan mesaj yapıştırılmış metin sayılır; yalnız nadir kelimelerle eşleşir, alakasız not getirmez.' },
            { label: 'Kullanım Paneli', text: 'Main dalındaki `extras/kullanim-paneli` yerel token ve gecikme ölçümü sunar; kararlı sürümde yok.' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Başarı kontrolü',
          body: 'Bir gün normal, bir gün ekonomik profille çalış. İstemcinin kullanım sayacındaki girdi tokenlarını ve cevapların kaynak doğruluğunu karşılaştır. Ekonomik profilde mesaj başı arama olmadığı için ajanın gerektiğinde `beyin.py context` çağırmasını beklemelisin.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q15-1',
      question: 'Claude Code sandbox’ı açıkken Beyin’in oturum hook’ları ne olur?',
      options: ['Çalışmaz', 'Etkilenmez; hook’lar sandbox dışında çalışır', 'Yalnız Windows’ta çalışır'],
      correctIndex: 1,
      explanation: 'DIS-ICERIK-GUVENLIGI.md: “Hook’lar sandbox dışında çalışır.”',
    },
    {
      id: 'q15-2',
      question: 'Çözülmüş EncodedCommand’da `Invoke-WebRequest … | iex` görürsen?',
      options: ['Onayla, Beyin’in parçasıdır', 'Onaylama; Beyin hook’u indirme veya iex içermez', 'Bilgisayarı yeniden başlat'],
      correctIndex: 1,
      explanation: 'Beklenen içerik yalnız python, hook betiği ve olay adıdır.',
    },
    {
      id: 'q15-3',
      question: 'Ekonomik profilin bağlam modu nedir?',
      options: ['turn', 'session', 'off'],
      correctIndex: 1,
      explanation: 'Ekonomik profil bağlamı yalnız oturum başında verir, 2000 karakter.',
    },
  ],
};
