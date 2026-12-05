import type { AgentPlatform, ContentBlock, Module, OperatingSystem } from '../types/academy';
import { createSkillLesson } from './lesson-skill';
import { AGENT_LABELS, BEYIN_INVOCATIONS, OPERATING_SYSTEM_LABELS } from './setupRoutes';
import { getSetupSteps, type SetupStep } from './setupSteps';

const clients = {
  codex: {
    open: 'Codex Desktop’ta yerel proje olarak kasa klasörünü seç ve yeni bir sohbet aç. CLI kullanıyorsan önce terminalde kasanın köküne geç, ardından `codex` komutunu çalıştır.',
    memory: 'Codex Memories etkinse önceki tercihleri yeni sohbetlere taşıyabilir. Kasa testinde ajan yanıtının yanında okuduğu Markdown dosyasının yolunu iste ve o dosyayı aç.',
    install: {
      windows: 'Codex’i Windows üzerinde masaüstü uygulamasıyla açabilirsin. CLI seçersen resmi kılavuzun Windows sekmesindeki adımları PowerShell’de uygula. Yeni PowerShell’de `codex --version` ile doğrula.',
      macos: 'Codex’i macOS masaüstü uygulamasıyla açabilirsin. CLI seçersen resmi kılavuzda macOS/Linux veya Homebrew adımlarını izle ve yeni Terminal’de `codex --version` çalıştır.',
      linux: 'Codex CLI’ı resmî kurulum kılavuzundan kur. Yeni terminalde `codex --version` ile doğrula.',
    },
    rulesPath: 'AGENTS.md',
    rules: 'Codex proje kökünden çalışma dizinine kadar talimatları toplar. Aynı dizinde `AGENTS.override.md` varsa onu önce seçer. Kuralı kaydettikten sonra yeni bir oturum aç.',
    ruleCheck: 'Beklenen yanıt gelmezse çalışma dizinine yakın bir override dosyası olup olmadığına ve kuralın hangi dizinde kaydedildiğine bak.',
    recovery: 'CLI’da `/hooks` ekranında kasa kancalarını ve güven durumunu incele. Avenox çalıştırmasında Desktop’ta açık skill çağrısı geçti, otomatik açılış bağlamı yalnız CLI kontrolünde teslim edildi. Desktop’ta açık çağrıyla doğrulamaya devam et.',
    permission: {
      windows: 'Proje dışına geçmeden önce Codex’in etkin izinlerini incele. Yönetilen profilde ayarların politika tarafından sınırlandırılması mümkündür. Windows sandbox veya MXC’yi değiştirmen gerekiyorsa resmi Windows belgesinden kendi ortamındaki desteği kontrol et.',
      macos: 'Kasa kendi projesinde çalışıyorsa diğer projeler için önce köprü rehberini incele. Codex workspace-write kullanıyorsa gereken ek yazma alanı `writable_roots` ile sınırlanabilir. Etkin izin profilini kontrol et.',
      linux: 'Kasa yolunu ve Codex oturumunun etkin izin profilini kontrol et.',
    },
    sources: { workspace: ['codex-memories'], rules: 'codex-agents', install: 'codex-quickstart', verify: 'codex-hooks' },
  },
  antigravity: {
    open: 'Antigravity App’te Projects bölümünden yerel proje ekle ve kasa klasörünü seç. Yeni oturumu bu projede aç. IDE’de çalışıyorsan kasayı Explorer’da açılmış tek çalışma alanı olarak doğrula.',
    memory: 'Antigravity proje bağlamı kuralları ve çalışma alanının dosyalarını kapsar. Kasanın okunduğunu sınamak için yeni oturumda benzersiz bir notu kaynak yoluyla iste. Önceki bir konuşmayı yeniden açmak taze oturum deneyi sayılmaz.',
    install: {
      windows: 'Resmi indirme sayfasından x64 veya ARM64 Windows kurucusunu seç. Kurulumdan sonra Antigravity App’i Başlat menüsünden aç ve yerel proje ekleyebildiğini kontrol et.',
      macos: 'Resmi indirme sayfasında Mac’in işlemcisine uygun Apple Silicon veya Intel sürümünü seç. DMG’yi açıp Antigravity’yi Uygulamalar klasörüne taşı. App’i açıp yerel proje ekleyebildiğini kontrol et.',
      linux: 'Resmî indirme sayfasından dağıtımına ve mimarine uygun Linux paketini seç. Uygulamayı açıp yerel proje ekle.',
    },
    rulesPath: 'GEMINI.md',
    rules: 'Kasa kökündeki `GEMINI.md` Markdown proje kuralı olarak yüklenir. Bir kuralı ayrı dosyaya almak için `.agents/rules/` altında `trigger` alanını kullan. Örneğin `always_on` o kapsamdaki her istekte geçerlidir.',
    ruleCheck: 'Beklenen yanıt gelmezse projenin kökünü, `GEMINI.md` adını ve aynı kapsamdaki diğer kuralları incele. Modüler kural denediysen ayrıca YAML içindeki `trigger` değerini denetle.',
    recovery: 'Antigravity App’te istem kutusuna `/beyin` yazıp skill’in listede göründüğünü kontrol et. IDE sürümünde etkin skill’leri yan panelde Customizations bölümünden inceleyebilirsin. Yazma izni istenirse onay ekranındaki hedefi kasa yoluyla karşılaştır.',
    permission: {
      windows: 'Proje konumunu Windows klasör seçicisinden aç ve PowerShell’in gösterdiği yol ile karşılaştır. Ajan komut onayı istediğinde hedefin kasa içindeki dosya olduğunu kontrol et.',
      macos: 'Finder klasör seçicisinde Terminal’in gösterdiği yolu açmak için Command+Shift+G kullanabilirsin. macOS klasör erişimi sorarsa kasa için gereken erişimi incele ve yeni projedeki dosya listesini doğrula.',
      linux: 'Terminalde pwd çıktısını yerel projenin tam yoluyla karşılaştır ve kasa erişimini doğrula.',
    },
    sources: { workspace: ['antigravity-projects'], rules: 'antigravity-rules', install: 'antigravity-setup', verify: 'antigravity-skills' },
  },
  claude: {
    open: 'Terminalde kasa klasörüne geç ve `claude` çalıştır. İlk oturumdaki proje güveni ekranında yolun kasayı gösterdiğini doğrula. Başka bir klasörde başlattığın eski oturum yerine burada yeni bir oturum kullan.',
    memory: 'Claude Code proje yönergelerini ve otomatik hafızayı `/memory` ekranından inceleyebilirsin. Avenox not testinde yanıtın geldiği dosya yolunu iste ve yolun kasa içindeki gerçek Markdown dosyasına ait olduğunu kontrol et.',
    install: {
      windows: 'PowerShell’de `claude --version` ile istemciyi doğrula. Kurulu değilse resmi kurulum belgesindeki Windows adımlarını uygula. WinGet kullanıyorsan paket adı `Anthropic.ClaudeCode`. Sonra yeni PowerShell aç.',
      macos: 'Terminal’de `claude --version` ile istemciyi doğrula. Kurulu değilse resmi macOS kurulum yolunu izle. Zaten Homebrew kullanıyorsan kararlı cask adı `claude-code`. Sonra yeni Terminal aç.',
      linux: 'Resmî Linux kurulum adımlarını izle. Yeni terminalde `claude --version` ile istemciyi doğrula.',
    },
    rulesPath: 'CLAUDE.md',
    rules: 'Kasa kökündeki `CLAUDE.md` oturum için proje talimatlarını taşır. Yüklenen talimat dosyalarını `/memory` ile incele. Bir kuralı ayrı Markdown dosyasına bölmek için `.claude/rules/` kapsamını kullanabilirsin.',
    ruleCheck: 'Beklenen yanıt gelmezse `/memory` çıktısında kasa dosyasını ara. Listelenmiyorsa terminalin başlangıç dizinini, adı ve kapsamı kontrol et.',
    recovery: 'Claude Code’da `/hooks` ile proje kancalarını incele. `.claude/settings.json` için güven ekranını ve kayıt izinlerini denetle. Açık `/beyin` çağrısı ile başlayıp ilk kaydın disk üzerinde oluştuğunu kontrol et.',
    permission: {
      windows: 'Yerel Windows oturumunu PowerShell’de başlat. Git Bash kullanıyorsan istemcinin hangi kabukla komut çalıştırdığını kontrol et. WSL kullanırken Linux yolu ve yorumlayıcısı geçerli olur. Alıştırma yerel Windows kasasını kullanır.',
      macos: 'Claude Code proje güvenini ve istenen komut izinlerini kasanın yolu üzerinden değerlendir. Kasa terminalde erişilebilirken ajan bir komutu reddediyorsa oturumun izin kurallarına bak.',
      linux: 'Claude Code’u kasanın kökünde aç ve istenen proje güvenini kasa yolu üzerinden incele.',
    },
    sources: { workspace: ['claude-memory', 'claude-setup'], rules: 'claude-memory', install: 'claude-setup', verify: 'claude-hooks' },
  },
} satisfies Record<AgentPlatform, {
  open: string;
  memory: string;
  install: Record<OperatingSystem, string>;
  rulesPath: string;
  rules: string;
  ruleCheck: string;
  recovery: string;
  permission: Record<OperatingSystem, string>;
  sources: { workspace: string[]; rules: string; install: string; verify: string };
}>;

function walkthroughBlocks(step: SetupStep): ContentBlock[] {
  const blocks: ContentBlock[] = [
    { type: 'heading', text: step.title },
    { type: 'paragraph', text: step.whyItMatters },
    { type: 'list', ordered: true, items: step.instructions.map(text => ({ text })) },
  ];

  for (const command of step.commands) {
    blocks.push({ type: 'code', code: command });
    blocks.push({ type: 'paragraph', text: 'Beklenen çıktı\n' + command.expected });
  }
  if (step.troubleshooting.length) {
    blocks.push({
      type: 'list',
      items: step.troubleshooting.map(({ symptom, fix }) => ({ label: symptom, text: fix })),
    });
  }
  return blocks;
}

export function getSetupModule(os: OperatingSystem, agent: AgentPlatform): Module {
  const client = clients[agent];
  const platformName = OPERATING_SYSTEM_LABELS[os];
  const agentName = AGENT_LABELS[agent];
  const invocation = BEYIN_INVOCATIONS[agent];
  const isMac = os !== 'windows';
  const shell = isMac ? 'Terminal' : 'PowerShell';
  const language = isMac ? 'bash' : 'powershell';
  const checkFolder = isMac ? 'pwd\nls -a' : 'Get-Location\nGet-ChildItem -Force';
  const checkRule = isMac ? `ls -l ./${client.rulesPath}` : `Get-Item -LiteralPath './${client.rulesPath}'`;
  const [prepare, chooseVault, install, connect, verify] = getSetupSteps(os, agent);
  const workspaceBlocks: ContentBlock[] = [
    { type: 'heading', text: `${agentName} ile kasanın kökünü aç` },
    { type: 'paragraph', text: 'Kasa, Markdown dosyalarının durduğu yerel klasördür. İlk denemede iç içe klasörlerde dolaşmak yerine kasanın kendisini çalışma alanı olarak aç. Henüz kasan hazır değilse üçüncü derste oluşturabilirsin.' },
    { type: 'paragraph', text: client.open },
    { type: 'code', code: { language, filename: shell + ' · kasa kökünde', code: checkFolder, explanation: 'İlk satır konumu, ikinci satır gizli dosyalar dahil klasörün içeriğini gösterir. Ajanın açık projesiyle bu yolu karşılaştır.' } },
    { type: 'heading', text: 'Kaydın geldiği yeri doğrula' },
    { type: 'paragraph', text: client.memory },
    { type: 'list', ordered: true, items: [
      { text: 'Test klasörüne hassas veri içermeyen bir Markdown dosyası kaydet. İçine yeni ve benzersiz bir etiket yaz.' },
      { text: 'Ajanı açık kasada yeni bir oturumla başlat. Dosya adını paylaşabilir, ancak etiketin değerini soruya yazmadan değeri ve kaynak yolunu isteyebilirsin.' },
      { text: 'Sonuçtaki dosyayı aç. Değer ve yol eşleşiyorsa ajan doğru klasördeki kaynağı okumuştur. Bu ilk okuma denemesi için motor kurulumu gerekmez.' },
    ] },
  ];
  if (agent === 'codex') workspaceBlocks.push({ type: 'widget', widgetId: 'codex-simulator' });

  return {
    id: 'module-5',
    number: 5,
    shortTitle: 'Kurulum ve Uygulama',
    title: 'İkinci Beyin kurulumu',
    category: 'Uygulamalı Kurulum',
    description: 'Kasanı, proje talimatlarını ve becerilerini kullandığın işletim sistemine ve ajana göre kur.',
    iconName: 'Terminal',
    lessons: [
      {
        id: 'm5-l1',
        title: 'Çalışma alanı ve kalıcı hafıza',
        subtitle: 'Kasanın konumunu, kaydın diskte bulunmasını ve yeni oturumda okunmasını doğrula.',
        estimatedMinutes: 9,
        difficulty: 'Başlangıç',
        verificationSummary: 'verified',
        sourceIds: [...client.sources.workspace, 'avenox-clients'],
        keyTakeaways: [
          `${agentName} oturumunu ${platformName} üzerindeki doğru kasa kökünde başlat.`,
          'Yeni oturumda kaydın değerini dosya yoluyla birlikte doğrula.',
        ],
        blocks: workspaceBlocks,
      },
      {
        id: 'm5-l2',
        title: 'Proje talimatlarını yaz',
        subtitle: 'Bir çalışma kuralını doğru dosyaya koy, kapsamını ve yüklendiğini denetle.',
        estimatedMinutes: 9,
        difficulty: 'Başlangıç',
        verificationSummary: 'verified',
        sourceIds: [client.sources.rules],
        keyTakeaways: [
          `${agentName} için proje kuralını ${client.rulesPath} dosyasında dene.`,
          'Uygulama kuralını talimat dosyasına, kaynak gerektiren kararları Markdown notlarına yaz.',
        ],
        blocks: [
          { type: 'heading', text: `${agentName} için ilk proje kuralı` },
          { type: 'paragraph', text: client.rules },
          { type: 'paragraph', text: 'Bir deneme klasöründe yeni dosyayı oluştur. Mevcut bir proje dosyan varsa örnek kuralı içeriği koruyarak ekle. Kasa notlarında kararın kendisini ve gerekçesini sakla.' },
          { type: 'code', code: {
            language: 'markdown',
            filename: client.rulesPath,
            code: '# Çalışma kuralları\n\n- Deneme notu özetinin ilk başlığı `## Kısa özet` olsun.\n- Kaynak kullanırsan cevapta dosya yolunu yaz.\n- Notta bulunmayan kararı ekleme.',
          } },
          { type: 'code', code: { language, filename: shell + ' · proje kökünde', code: checkRule, explanation: 'Dosyanın adı ve uzantısı ile doğru dizinde kaydedildiğini kontrol et.' } },
          { type: 'heading', text: 'Yeni oturumda kuralı sına' },
          { type: 'paragraph', text: '“Deneme notunu özetle ve proje kuralını hangi dosyadan aldığını yaz” diye sor. Yanıtta örnekteki başlık ile doğru talimat yolunu ara. Başlık adını isteme kopyalama.' },
          { type: 'callout', title: 'Kural yüklenmediyse', variant: 'tip', body: client.ruleCheck },
        ],
      },
      {
        id: 'm5-l3',
        title: 'Kasa ve motor kurulumu',
        subtitle: 'Python sürümünü denetle, sürüm paketini doğrula ve yerel motoru hazırla.',
        estimatedMinutes: 14,
        difficulty: 'Uygulamalı',
        verificationSummary: 'verified',
        sourceIds: ['avenox-release', 'avenox-install', client.sources.install],
        keyTakeaways: [
          `${platformName} üzerinde Python 3.11+ ve aynı sürüme ait ZIP ile SHA-256 dosyasını kullan.`,
          `${agentName} bağlantısına geçmeden önce kasa yolunu ve doctor çıktısını kontrol et.`,
        ],
        blocks: [
          { type: 'widget', widgetId: 'setup-walkthrough' },
          ...walkthroughBlocks(prepare),
          ...walkthroughBlocks(chooseVault),
          ...walkthroughBlocks(install),
          { type: 'callout', variant: 'tip', title: `${agentName} hazırlığı`, body: client.install[os] },
        ],
      },
      {
        id: 'm5-l4',
        title: 'Ajanı bağla ve yeni oturumda doğrula',
        subtitle: 'Kasayı seçtiğin ajanla aç, bir deneme kaydını dosyasıyla doğrula ve cihaz değişimini dene.',
        estimatedMinutes: 13,
        difficulty: 'Uygulamalı',
        verificationSummary: 'unverified',
        sourceIds: ['avenox-clients', 'avenox-move', 'avenox-bridge', client.sources.verify,
          ...(agent === 'codex' ? [isMac ? 'codex-config' : 'codex-windows'] : [])],
        keyTakeaways: [
          `${agentName} oturumunda ${invocation} becerisiyle küçük bir kaydı dosyaya yaz ve ikinci oturumda kaynağıyla geri getir.`,
          'Yeni cihazda kullanıcı notlarını geri yükledikten sonra kurulum ve okuma testini tekrarla.',
        ],
        blocks: [
          ...walkthroughBlocks(connect),
          { type: 'paragraph', text: client.permission[os] },
          ...walkthroughBlocks(verify),
          { type: 'callout', title: `${agentName} bağlantısını incele`, variant: 'tip', body: client.recovery },
          { type: 'heading', text: `Kasayı ${platformName} cihazına taşı` },
          { type: 'paragraph', text: isMac
            ? 'Kullanıcı notlarını ve kendi belgelerini önce yedekle. Yeni cihazda taşınan kasanın tam yolunu Terminal’de `pwd` ile doğrula. Çoklu cihaz rehberine göre V3’ü bu yol üzerinde kur, `python3 beyin.py doctor` çalıştır ve önceki cihazdaki bir deneme kaydını yeni oturumda bul.'
            : 'Kullanıcı notlarını ve kendi belgelerini önce yedekle. Yeni Windows cihazında taşınan kasanın tam yolunu PowerShell’de `Get-Location` ile doğrula. Çoklu cihaz rehberine göre V3’ü bu yol üzerinde kur, `py -3 beyin.py doctor` çalıştır ve önceki cihazdaki bir deneme kaydını yeni oturumda bul.' },
          { type: 'paragraph', text: 'İki cihazda aynı SQLite çalışma dosyasını eşzamanlı eşitleme. Kasa yeni konuma taşındığında ajan projesi ve izinleri için yeni yolu kullan.' },
        ],
      },
      createSkillLesson(os, agent),
    ],
    quiz: [
      {
        id: 'q5-1',
        question: `${agentName} için bu rotada kullandığın proje talimat dosyası hangisi?`,
        options: ['beyin.py', client.rulesPath, 'SKILL.md'],
        correctIndex: 1,
        explanation: `Denemede ${client.rulesPath} dosyasını kasa köküne kaydettin. SKILL.md tek bir becerinin iş akışını taşır.`,
      },
      {
        id: 'q5-2',
        question: `${platformName} üzerinde ZIP paketinin SHA-256 özetini hangi komutla hesapladın?`,
        options: ['beyin.py sync', 'beyin.py doctor', os === 'linux' ? 'sha256sum' : isMac ? 'shasum -a 256' : 'Get-FileHash -Algorithm SHA256'],
        correctIndex: 2,
        explanation: 'Komutun verdiği özeti aynı sürüm için resmi sayfada yayımlanan SHA-256 değeriyle karşılaştırırsın.',
      },
      {
        id: 'q5-3',
        question: `${agentName} ile ${invocation} kullanarak yeni oturumda geri çağırmayı nasıl doğrularsın?`,
        options: [
          'Yanıttaki değeri ve kaynak yolunu diskteki dosyayla karşılaştırırım.',
          'Beklenen değeri soruya koyar ve yanıtın aynısını vermesini isterim.',
          'Kurulum komutu bittiğinde oturum testini tamamlanmış sayarım.',
        ],
        correctIndex: 0,
        explanation: 'Değerin istemde bulunmaması ve kaynak dosyanın eşleşmesi yeni oturumun gerçek kaydı bulduğunu gösterir.',
      },
    ],
  };
}

export const module5Setup = getSetupModule('windows', 'codex');
