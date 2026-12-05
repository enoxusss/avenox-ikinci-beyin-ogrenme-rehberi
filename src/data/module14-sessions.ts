import { Module } from '../types/academy';

/** Oturum takibi. Kaynak: RUNTIME.md (session-writes, session-undo, receipt evidence), release 3.20.0. */
export const module14Sessions: Module = {
  id: 'module-14',
  number: 14,
  shortTitle: 'Oturum Takibi & Geri Alma',
  title: 'Bir oturumda ne değişti? Plan ile gerçek geri alma',
  category: 'Oturum',
  description:
    '`session-writes` ile yazımları görmek, `session-undo` ile yalnız plan çıkarmak, receipt kanıt düzeylerini okumak ve geri almayı elle güvenle yapmak.',
  iconName: 'History',
  lessons: [
    {
      id: 'm14-l1',
      sourceIds: ['avenox-runtime', 'rel-3-20'],
      title: 'session-writes ve session-undo',
      subtitle: '3.20.0 ile gelen iki komut. Biri listeler, öbürü yalnız plan yapar. Hiçbiri dosya değiştirmez.',
      estimatedMinutes: 14,
      difficulty: 'İleri',
      verificationSummary: 'verified',
      keyTakeaways: [
        '`session-writes` CLI ve editör üzerinden gözlenen yazımları oturuma göre listeler. Kayıtlar 30 gün saklanır.',
        '`session-undo` her not için `candidate`, `already_at_target` veya sebepli `skip` verir ve dosya değiştirmez.',
        'Araya başka bir yazım girdiyse `chain_break` işaretlenir. Her adayda `ownership: unverified` vardır.',
        'Gizli notların yolları gösterilmez; bilinmeyen not gibi görünür.',
      ],
      blocks: [
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Kasa klasöründe',
            code: '# Bir oturumda yazılan notlar\npython3 beyin.py session-writes --session <oturum>\npython3 beyin.py session-writes --harness claude        # son Claude oturumu\npython3 beyin.py session-writes --source knowledge/x.md   # bu notu yazan oturumlar\n\n# Geri alma planı (hiçbir şeyi değiştirmez)\npython3 beyin.py session-undo --session <oturum>',
          },
        },
        { type: 'widget', widgetId: 'session-undo-sim' },
        { type: 'heading', text: 'Plan sonuçlarını okumak' },
        {
          type: 'table',
          headers: ['Sonuç', 'Anlamı', 'Ne yaparsın'],
          rows: [
            ['`candidate`', 'Oturumun kendi zincirli `cli` yazımları; kitlenin görebileceği bir note-edit yedeği var', 'Yedeği açıp karşılaştır, istersen elle geri koy'],
            ['`already_at_target`', 'Not zaten oturumdan önceki hâlinde', 'Bir şey yapma'],
            ['`skip` + `chain_break`', 'Araya başka bir yazım (başka oturum veya editör) girdi', 'İki değişikliği elle birleştir'],
            ['`skip` (editör / yedek yok)', 'Yazım editörden geldi veya yedek yok', 'Kasa yedeğine veya Git geçmişine bak'],
          ],
          caption: 'docs/v3/RUNTIME.md',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Neden otomatik geri alma yok?',
          body: '`ownership: unverified`: satırı düşmüş bir yazar ya da aynı baytları kaydeden bir insan aynı izi bırakır. Beyin bir yazımın gerçekten o oturuma ait olduğunu kanıtlayamaz. Bu yüzden plan verir, kararı ve uygulamayı sana bırakır.',
          verification: 'verified',
        },
        { type: 'heading', text: 'Receipt kanıt düzeyleri' },
        {
          type: 'table',
          headers: ['`evidence`', 'Anlamı'],
          rows: [
            ['`verified`', 'Receipt’teki her not referansı için aynı oturum ve istemciden bir `cli` yazım satırı var'],
            ['`partial`', 'Referansların bir kısmı için satır var'],
            ['`claim_only`', 'Hiçbir referans için satır yok; yalnız beyan'],
            ['`unknown`', 'Bağlam yok (eski sürüm receipt’i, silinmiş çalışma dizini vb.)'],
          ],
          caption: 'Terminalde `Kayıt kanıtı: <durum>`; `verified` dışındaki her durum `Uyarı:` ile başlar.',
        },
        {
          type: 'deep-dive',
          title: 'Kayıt kapsamı ve saklama',
          paragraphs: [
            'Yazım kaydı CLI ve editör üzerinden gözlenen yazımları kapsar. Kabuk komutuyla veya başka bir programla yapılan değişiklik görünmeyebilir. Codex’te yalnız dış `exec` çağrısını bildiren hostlarda içteki `apply_patch` yazımı kaçabilir.',
            'Kayıt 30 günlük saklama politikasına tabidir. Kayıt yoksa, okunamıyorsa veya süresi dolmuşsa plan bunu söyler; “değişiklik yok” demek değildir.',
            '`receipt-forget-preview` tek bir receipt’in yerel dosyasının ve dizin satırının durumunu gösterir. Dosya silmez; yedekler ve diğer cihazlar kapsam dışıdır.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Başarı kontrolü',
          body: 'Bir test kasasında ajana sentetik bir not yazdır ve düzenlettir. Oturumu kapat, `session-writes --session <oturum>` ile notu gör, `session-undo` ile `candidate` sonucunu al. Dosyanın değişmediğini editörde doğrula.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q14-1',
      question: '`session-undo` ne yapar?',
      options: ['Oturumun yazımlarını geri alır', 'Yalnız geri alma planı çıkarır, dosya değiştirmez', 'Kasayı siler'],
      correctIndex: 1,
      explanation: 'RUNTIME.md: “yalnız plan yapar ve hiçbir şeyi değiştirmez”.',
    },
    {
      id: 'q14-2',
      question: '`chain_break` neyi gösterir?',
      options: ['Ağ bağlantısının koptuğunu', 'Oturumun yazımları arasına yabancı bir yazım girdiğini', 'Notun gizli olduğunu'],
      correctIndex: 1,
      explanation: 'Araya giren yabancı satır zinciri bozar; birleştirme elle yapılmalıdır.',
    },
    {
      id: 'q14-3',
      question: 'Receipt kanıtı `claim_only` ise?',
      options: ['Her şey doğrulandı', 'Receipt’teki notlar için yazım satırı yok; yalnız beyan', 'Receipt silindi'],
      correctIndex: 1,
      explanation: 'Beyan ile kanıt ayrı şeylerdir.',
    },
  ],
};
