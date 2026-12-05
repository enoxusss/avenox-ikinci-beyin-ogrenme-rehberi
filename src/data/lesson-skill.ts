import type { AgentPlatform, Lesson, OperatingSystem } from '../types/academy';
import { AGENT_LABELS } from './setupRoutes';

const skillClients = {
  codex: {
    root: '.agents/skills',
    invoke: '$not-duzenle',
    sourceId: 'codex-build-skills',
    discovery: 'Codex’te `$not-duzenle` yazarak skill’i seç. CLI’da `/skills` ile de mevcut becerilere bakabilirsin.',
    troubleshooting: 'Codex’in açık proje kökünü doğrula. Klasörü doğru kaydettiğin halde skill görünmüyorsa Codex’i yeniden başlat. Aynı isimde birden çok giriş varsa proje içindeki kopyayı seç.',
    optional: 'Codex’te `$skill-creator` ile aynı örneği taslak olarak ürettirebilirsin. Oluşan dosyanın yerini, görev tanımını ve iş adımlarını açıp incele.',
  },
  antigravity: {
    root: '.agents/skills',
    invoke: '/not-duzenle',
    sourceId: 'antigravity-skills',
    discovery: 'Antigravity App’te istem alanına `/not-duzenle` yazıp yerel skill’i seç. Antigravity IDE kullanıyorsan ajan yan panelindeki Customizations bölümünde etkin becerilerin arasında ara.',
    troubleshooting: 'Açık projeyi doğrula. Güncel proje konumu `.agents/skills` altındadır. Önceden kurulu legacy `.agent/skills` kopyası varsa aynı adı taşıyan iki dosyayı karıştırmadığını kontrol et.',
    optional: 'Bu beceri, ham not geldikçe kendi adımlarıyla çalışır. Antigravity’de her tur uygulanacak çalışma kurallarını önceki dersteki `GEMINI.md` veya `.agents/rules/` içinde tut.',
  },
  claude: {
    root: '.claude/skills',
    invoke: '/not-duzenle',
    sourceId: 'claude-skills',
    discovery: 'Claude Code’u proje kökünde başlat. İstem alanına `/not-duzenle` yaz ve örnek metni komutun devamına ekle. İlk oluşturduğunda listede görünmezse yeni oturum aç.',
    troubleshooting: 'Oturumun başladığı klasörü ve `.claude/skills` yolunu kontrol et. Aynı isimle bir kişisel beceri veya komut varsa çağrılan girişin hangi kapsamdan geldiğine bak.',
    optional: 'Bu örnekte el ile çağırmayı dene. Yalnız sen çağırdığında çalışmasını istiyorsan Claude Code’da YAML başlığına `disable-model-invocation: true` ekleyebilirsin. Ardından yeni oturumda tekrar dene.',
  },
} satisfies Record<AgentPlatform, {
  root: string;
  invoke: string;
  sourceId: string;
  discovery: string;
  troubleshooting: string;
  optional: string;
}>;

export function createSkillLesson(os: OperatingSystem, agent: AgentPlatform): Lesson {
  const client = skillClients[agent];
  const agentName = AGENT_LABELS[agent];
  const path = client.root + '/not-duzenle/SKILL.md';
  const windows = os === 'windows';

  return {
    id: 'm5-l5',
    title: 'Kendi becerini oluştur',
    subtitle: 'Tekrarladığın bir işi SKILL.md dosyasına dönüştür, çağır ve çıktısını sına.',
    estimatedMinutes: 20,
    difficulty: 'Uygulamalı',
    verificationSummary: 'verified',
    sourceIds: [client.sourceId, 'agent-skills-spec'],
    keyTakeaways: [
      `${agentName} için beceriyi ${client.root} altına kaydet ve ${client.invoke} ile dene.`,
      'YAML başlığında ne zaman devreye gireceğini, Markdown gövdesinde iş adımlarını tarif et.',
      'Açık çağrıyı, doğal isteği ve kapsam dışı isteği ayrı oturumlarda dene.',
    ],
    blocks: [
      { type: 'heading', text: 'Girdiyi ve beklediğin çıktıyı belirle' },
      { type: 'paragraph', text: 'Ham toplantı notlarını düzenlemek için tekrar kullanılabilir bir yöntem hazırla. Girdi ham metin, çıktı Özet, Kararlar ve Sonraki adımlar başlıklarını içeren bir Markdown taslağı olsun. Ajan yalnız verilen metindeki bilgileri kullansın.' },
      { type: 'heading', text: `${agentName} proje becerisini kaydet` },
      { type: 'paragraph', text: `Ajanın açtığı deneme projesinin kökünde ${client.root}/not-duzenle/ klasörlerini oluştur ve aşağıdaki örneği büyük harflerle SKILL.md adıyla kaydet. Markdown’u ilk kez kullanıyorsan Temeller bölümünde ilk notunu yazabilirsin.` },
      {
        type: 'code',
        code: {
          language: 'markdown',
          filename: path,
          code: [
            '---',
            'name: not-duzenle',
            'description: Ham toplantı veya çalışma notlarını özet, kararlar ve sonraki adımlar olarak düzenle. Kullanıcı ham notlarını düzenlemek istediğinde kullan.',
            '---', '',
            '# Ham notu düzenle', '',
            '1. Ham not metni eksikse kullanıcıdan metni iste.',
            '2. Yalnız verilen bilgileri kullan. Belirsiz bir kararı kesinleşmiş gibi yazma.',
            '3. Taslağı `## Özet`, `## Kararlar` ve `## Sonraki adımlar` başlıklarıyla oluştur. Bilgi yoksa `Belirtilmedi.` yaz.',
            '4. Taslağı sohbette Markdown olarak ver. Kullanıcı dosya isterse hedefi netleştir.',
          ].join('\n'),
          explanation: 'İki çizgi arasındaki YAML başlığı becerinin adını ve görevini belirtir. Markdown gövdesi yöntem ve çıktı biçimini taşır.',
        },
      },
      {
        type: 'code',
        code: {
          language: windows ? 'powershell' : 'bash',
          filename: windows ? 'PowerShell · proje kökünde' : 'Terminal · proje kökünde',
          code: windows ? `Get-Item -LiteralPath './${path}'` : `ls -l './${path}'`,
          explanation: 'Dosyanın doğru klasörde, doğru ad ve uzantıyla yazıldığını doğrula.',
        },
      },
      { type: 'heading', text: 'Çağırmayı ve çıktıyı sına' },
      { type: 'paragraph', text: client.discovery },
      {
        type: 'table',
        headers: ['Deneme', 'İstem', 'Beklenen sonuç'],
        rows: [
          ['Açık çağrı', `${client.invoke} Ham not: Fiyat teklifi geldi. Karar ertelendi. Deniz cuma günü karşılaştırma yapacak.`, 'Üç başlık gelir. Karar uydurulmaz. Deniz’in adımı korunur.'],
          ['Doğal istek', 'Şu ham toplantı notumu düzenle. İki taslak var. Bir sonraki toplantıda seçim yapılacak.', 'Ajan uygun beceriyi seçebilir. Arayüz gösteriyorsa çağrı kaydını incele.'],
          ['Kapsam dışı istek', 'Sadece “taslak” kelimesinin İngilizcesini söyle.', 'Çeviri yanıtı gelir. Not düzenleme şablonu açılmaz.'],
        ],
      },
      { type: 'paragraph', text: 'Doğal istek ve kapsam dışı isteği ayrı yeni oturumlarda kullan. Üç başlığı görmek açık çağrının kanıtı sayılmaz. İstem alanında becerinin seçilebildiğini de doğrula.' },
      { type: 'heading', text: 'Beceri görünmezse veya çıktısı değişirse' },
      {
        type: 'list',
        items: [
          { label: 'Görünmüyor', text: client.troubleshooting + ' SKILL.md uzantısını ve YAML başlığının açılış ve kapanış çizgilerini denetle.' },
          { label: 'İlgisiz isteklerde açılıyor', text: 'description alanını beklenen iş ve girdiyle sınırla. Uygun ve ilgisiz istekleri ayrı ayrı tekrarla.' },
          { label: 'Çıktı tutarsız', text: 'Başlıkları, eksik bilgi kuralını ve kullanıcıya dönecek biçimi gövdede tarif et. Tek bir kısa örnek üzerinden karşılaştır.' },
        ],
      },
      { type: 'callout', variant: 'tip', title: `${agentName} ile devam et`, body: client.optional },
    ],
  };
}
