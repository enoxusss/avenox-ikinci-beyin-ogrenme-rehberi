import type { Lesson } from '../types/academy';

export const markdownLesson: Lesson = {
  id: 'm1-l3',
  title: 'Markdown (.md) ile ilk notunu yaz',
  subtitle: 'Düz metin dosyası oluştur, temel işaretleri kullan ve notunun nasıl göründüğünü kontrol et.',
  estimatedMinutes: 12,
  difficulty: 'Uygulamalı',
  verificationSummary: 'verified',
  keyTakeaways: [
    'Markdown dosyası, genellikle .md uzantısıyla kaydedilen düz metindir.',
    'Aynı dosyayı düzenleyicide işaretleriyle, önizlemede biçimlendirilmiş olarak görürsün.',
    'Dosyanın adı ve yeri, README.md, AGENTS.md ve SKILL.md gibi dosyaların nasıl kullanılacağını belirler.',
  ],
  blocks: [
    { type: 'heading', text: '1. Dosyayı oluştur' },
    {
      type: 'list',
      ordered: true,
      items: [
        { text: 'VS Code’da bir deneme klasörü aç. Dosya gezginindeki Yeni Dosya simgesiyle `ilk-not.md` oluştur.' },
        { text: 'Aşağıdaki örneği kopyala ve kaydet. Başka bir düzenleyici kullanıyorsan düz metin ve UTF-8 seç. Windows’ta dosya uzantılarını göstererek adının `ilk-not.md` olarak bittiğini kontrol et.' },
        { text: 'VS Code komut paletinde `Markdown: Open Preview to the Side` komutunu çalıştır. Düzenleyicide bir satırı değiştir ve önizlemede sonucunu gör.' },
      ],
    },
    {
      type: 'code',
      code: {
        language: 'markdown',
        filename: 'ilk-not.md',
        code: [
          '# Markdown çalışma notum', '',
          'Bugün **başlık** ve *vurgu* yazmayı denedim.', '',
          '## Sonraki adımlar', '',
          '1. Bu dosyayı kaydet.',
          '2. Önizlemeyi aç.', '',
          '- Bir örnek daha yaz.',
          '- Dosya adını `ilk-not.md` olarak kontrol et.', '',
          '> Kaydettiğim dosyayı başka bir metin düzenleyicide de açabilirim.', '',
          '[Markdown rehberi](https://commonmark.org/help/)', '',
          '```text', 'Bu satır bir kod bloğunda düz görünür.', '```',
        ].join('\n'),
        explanation: 'Önizlemede ana başlık, alt başlık, kalın ve italik metin, iki liste, alıntı, tıklanabilir bağlantı ve ayrı bir kod bloğu görmelisin.',
      },
    },
    { type: 'heading', text: '2. İşaretleri kendin değiştir' },
    {
      type: 'list',
      items: [
        { label: 'Başlık ve paragraf', text: 'Bir ana başlık için `#`, alt başlık için `##` yaz ve ardından boşluk bırak. Paragrafları boş satırla ayır.' },
        { label: 'Liste ve vurgu', text: 'Madde için satıra `- `, sıralı liste için `1. ` ile başla. Kalın metni iki, italik metni bir yıldızla çevrele.' },
        { label: 'Bağlantı', text: 'Köşeli paranteze görünen adı, hemen ardındaki yuvarlak paranteze adresi yaz. Adres `plan.md` ise aynı klasördeki plan dosyasını gösterir.' },
        { label: 'Kod', text: 'Kısa bir dosya adı veya komutu tek ters tırnakla çevrele. Çok satırlı bir örneği kendi satırındaki üç ters tırnakla aç ve kapat.' },
      ],
    },
    { type: 'heading', text: '3. Dosyanın amacını ayırt et' },
    {
      type: 'table',
      table: {
        headers: ['Dosya', 'Ne yazılır?'],
        rows: [
          ['`ilk-not.md`', 'Kendi bilgilerin, kararların ve kaynakların.'],
          ['`README.md`', 'Projeyi açan kişinin bilmesi gerekenler ve çalıştırma adımları.'],
          ['`AGENTS.md`', 'Codex’in ilgili proje kapsamında izleyeceği çalışma talimatları.'],
          ['`SKILL.md`', 'Belirli bir iş akışı için skill adı, açıklaması ve uygulama adımları.'],
        ],
      },
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Kendi notunla dene',
      body: '`karar-notu.md` adlı bir dosya aç. Bir başlık, kararının tek cümlelik gerekçesi, iki maddelik bir yapılacaklar listesi ve bir kaynak bağlantısı yaz. Önizlemede liste iç içe görünüyorsa girintiyi, bağlantı açılmıyorsa adresi, Türkçe harfler bozuluyorsa UTF-8 kaydını kontrol et.',
    },
  ],
};
