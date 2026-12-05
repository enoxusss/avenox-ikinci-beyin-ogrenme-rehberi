import type { AgentPlatform, CodeBlockData, OperatingSystem } from '../types/academy';
import { BEYIN_INVOCATIONS } from './setupRoutes';

export const AVENOX = 'https://github.com/avenoxai/avenoxbeyin';
export const RELEASE_VERSION = '3.20.0';
export const RELEASE_PAGE = AVENOX + '/releases/latest';
export const AGENT_GUIDE = AVENOX + '/blob/main/beyin.md';

export interface SetupCommand extends CodeBlockData {
  expected: string;
}

export interface SetupStep {
  id: string;
  stageLabel: string;
  title: string;
  whyItMatters: string;
  instructions: string[];
  commands: SetupCommand[];
  troubleshooting: { symptom: string; fix: string }[];
  links?: { label: string; url: string }[];
}

export function isSetupPathComponent(value: string, os: OperatingSystem): boolean {
  if (!value || value === '.' || value === '..' || /[\u0000-\u001f/\\]/.test(value)) return false;
  return os !== 'windows' || !/[:*?"<>|]|[. ]$|^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(value);
}

const platforms = {
  windows: {
    terminal: 'Başlat menüsünü aç, PowerShell yaz ve Windows PowerShell’i aç. Windows Terminal kullanıyorsan PowerShell sekmesini seç.',
    python: 'Python yoksa python.org üzerinden Windows için resmî yükleyiciyi aç ve Python 3.11 veya üstünü kur. Python Install Manager kullanıyorsan kurulumdan sonra yeni PowerShell’de py install 3.12 çalıştır. Ardından pencereyi yeniden açıp sürümü kontrol et.',
    home: 'C:\\Users\\Kullanici',
    help: 'https://docs.python.org/3/using/windows.html',
  },
  macos: {
    terminal: '⌘+Boşluk ile Spotlight’ı aç, Terminal yaz ve Return’e bas. Açılan Terminal penceresinde varsayılan zsh kabuğunu kullanabilirsin.',
    python: 'python.org macOS indirme sayfasından Mac sürümünle uyumlu, imzalı universal2 .pkg yükleyicisini indir. Bu paket hem Apple Silicon hem Intel Mac’lerde çalışır. Finder → İndirilenler’den .pkg dosyasını aç, Devam Et ve Yükle adımlarını izle. Gerekirse macOS’un kurulum onayını ver. Terminal’i ⌘+Q ile kapatıp yeniden aç ve python3 sürümünü ölç. Eski sürüm görünüyorsa command -v python3 ile hangi Python’un seçildiğini gör. Apple’ın /usr/bin altındaki Python’unu değiştirme.',
    home: '/Users/kullanici',
    help: 'https://docs.python.org/3/using/mac.html',
  },
  linux: {
    terminal: 'Uygulamalar menüsünden Terminal’i aç. Birçok masaüstünde Ctrl+Alt+T de çalışır. Aşağıdaki bloklar Bash sözdizimi kullanır. Fish gibi başka bir kabuk açıksa terminale bash yazıp Enter’a bas.',
    python: 'Python 3.11+ ve curl eksikse dağıtımının resmî paket yöneticisini kullan. Güncel Ubuntu/Debian için sırayla sudo apt update ve sudo apt install python3 curl, Fedora için sudo dnf install python3 curl, Arch için sudo pacman -Syu python curl. sudo parola girerken karakter göstermez. Yöneticinin paket özetini okuyup onayla. Depodaki python3 3.11’den eskiyse dağıtımının desteklediği yeni Python’u ayrı şekilde kur ve seçtiğin yorumlayıcıyla devam et. Sistem Python’una dokunma.',
    home: '/home/kullanici',
    help: 'https://docs.python.org/3/using/unix.html',
  },
};

export function getSetupSteps(
  os: OperatingSystem,
  agent: AgentPlatform,
  folderName = 'Beynim',
  pythonFallback = false,
): SetupStep[] {
  const windows = os === 'windows';
  const py = windows ? (pythonFallback ? 'python' : 'py -3') : 'python3';
  const language = windows ? 'powershell' : 'bash';
  const folder = isSetupPathComponent(folderName, os) ? folderName : 'Beynim';
  const sampleVault = platforms[os].home + (windows ? '\\' : '/') + folder;
  const escaped = windows ? folder.replace(/['\u2018-\u201b]/g, "$&$&") : folder.replaceAll("'", "'\"'\"'");
  const command = (filename: string, code: string, explanation: string, expected: string): SetupCommand =>
    ({ language, filename, code: windows && code.includes('\n') ? '. {\n' + code.split('\n').map(line => '  ' + line).join('\n') + '\n}' : code, explanation, expected });
  const message = (filename: string, code: string, expected: string): SetupCommand =>
    ({ language: 'metin', filename, code, expected });
  const id = (stage: number) => os + '-' + agent + '-guide-' + stage;
  const archiveGuard = windows
    ? 'if (-not $actual -or $expected -notmatch "^[0-9a-f]{64}$" -or $actual -ine $expected) { throw "SHA-256 uyusmuyor" }'
    : 'test -n "$actual" && test "${#expected}" -eq 64 && test "$actual" = "$expected"';
  const enterVault = windows
    ? 'Set-Location -LiteralPath "$vaultPath" -ErrorAction Stop\nGet-Location\nTest-Path -LiteralPath ./beyin.py -PathType Leaf'
    : 'cd "$vault_path" && pwd && test -f ./beyin.py && printf "beyin.py bulundu\\n"';
  const pythonMissing = windows
    ? "No installed Python found!"
    : (os === 'macos' ? 'zsh: command not found: python3' : 'bash: python3: command not found');
  const exeError = windows ? 'python.exe' : 'python3';

  return [
    {
      id: id(1),
      stageLabel: 'Terminal ve Python',
      title: 'Terminali aç ve Python’u doğrula',
      whyItMatters: 'Kurucu ve yerel hafıza motoru Python 3.11 veya üstüyle çalışır. Git, pip, Mem0 ve ek bir API anahtarı gerekmez. Obsidian isteğe bağlıdır.',
      instructions: [
        platforms[os].terminal,
        'Kopyala düğmesi yalnız komutu alır. Terminale yapıştır ve Enter’a bas. İstem satırındaki PS, >, % veya $ işaretleri terminalin kendi göstergesidir. Çıktı örnekleri de yapıştırılmaz.',
        'Bir blok birden çok satır içeriyorsa sırasıyla uygula ve bir sonraki bloğa geçmeden beklenen sonucu kontrol et. Yapıştırma onayı çıkarsa metni gözden geçir. İndirme ve kurulum boyunca aynı pencereyi kullan. Yol değişkenleri bu pencere açıkken saklanır.',
        platforms[os].python,
      ],
      commands: [
        command('Herhangi bir klasör', py + ' --version', 'Çalışan yorumlayıcının sürümünü gösterir. Python 3.11 veya üstüyle devam et.', 'Python 3.12.10'),
        ...(windows ? [
          command('Herhangi bir klasör · yalnız py çalışmazsa', 'python --version', 'Python başka bir yoldan kurulu olabilir. Bu komut 3.11+ verirse rehberde Python komutu olarak python’u seç. Derslerde py -3 gördüğünde yerine python yaz.', 'Python 3.12.10'),
        ] : os === 'macos' ? [
          command('Herhangi bir klasör · sürüm eskiyse', 'command -v python3', 'Terminalin seçtiği çalıştırılabilir dosyanın yolunu gösterir. Yeni kurulumdan sonra sürümü tekrar ölç.', '/usr/local/bin/python3'),
        ] : [
          command('Herhangi bir klasör', 'curl --version', 'İndirme aracının mevcut olduğunu kontrol eder. Yoksa curl paketini kur.', 'curl 8.x …'),
        ]),
      ],
      troubleshooting: [
        { symptom: pythonMissing, fix: windows ? 'Önce python --version çalıştır. Uygun sürüm varsa python ile devam et. İki komut da çalışmazsa resmî Windows yükleyicisini kullan.' : 'Yukarıdaki işletim sistemi adımlarıyla Python’u kur ve yeni terminal aç.' },
        { symptom: 'Python 3.10.12', fix: 'Komut çalışıyor ancak bu sürüm yetersiz. Python 3.11+ kur, terminali yeniden aç ve hangi yorumlayıcıyı kullanacağını sürüm komutuyla tekrar doğrula.' },
        ...(windows ? [{ symptom: "py : The term 'py' is not recognized as the name of a cmdlet, function, script file, or operable program.", fix: 'Python başlatıcısı bulunamadı. python --version ile doğrudan yorumlayıcıyı kontrol et veya resmî yükleyiciyi kullan.' }] : []),
      ],
      links: [
        { label: 'Python resmî indirmeleri', url: 'https://www.python.org/downloads/' },
        { label: 'İşletim sistemine özel Python belgesi', url: platforms[os].help },
      ],
    },
    {
      id: id(2),
      stageLabel: 'İndir ve doğrula',
      title: 'Kararlı ZIP’i indir, SHA-256’yı karşılaştır',
      whyItMatters: 'GitHub sürümündeki SHA-256 dosyası, indirdiğin ZIP’in beklenen özetiyle eşleştiğini kontrol etmene yarar. Karşılaştırma başarılı olunca arşivi açabilirsin.',
      instructions: [
        'Resmî “Son kararlı sürüm” bağlantısını aç. Başlıkta Latest işaretini, aşağıdaki Assets bölümünde aynı sürüm numarasıyla biten .zip ve .zip.sha256 dosyalarını bul. Beyin paketinin adı beyin-v3- ile başlar. GitHub’ın otomatik Source code arşivleri ayrı dosyalardır.',
        'İlk komutu çalıştır, terminal sürümü sorunca sayfadaki sayıyı başındaki v olmadan yaz ve Enter’a bas. Örneğin V3.20.0 için 3.20.0 yazılır. Son sürüm sayfası ileride farklı bir sürüm gösterebilir.',
        'Geçici klasörü oluştur, ardından iki dosyayı resmî GitHub adresinden indir. Son blokta iki uzun satırı ve en alttaki eşleşme mesajını kontrol et.',
      ],
      commands: [
        command('Herhangi bir klasör', windows ? '$version = Read-Host "GitHub Latest surumu (ornegin 3.20.0)"' : 'printf "GitHub Latest surumu (ornegin 3.20.0): "; read -r version', 'Sürüm numarasını terminalden alır. Soruyu gördüğünde sayıyı yazıp Enter’a bas.', 'GitHub Latest surumu (ornegin 3.20.0): 3.20.0'),
        command('Herhangi bir klasör → yeni geçici indirme klasörü', windows ? [
          'if ($version -notmatch "^[0-9]+\\.[0-9]+\\.[0-9]+$") { throw "Surum bicimi X.Y.Z olmali" }',
          '$download = Join-Path $env:TEMP ("beyin-v3-" + [guid]::NewGuid().ToString("N"))',
          'New-Item -ItemType Directory -Path "$download" -ErrorAction Stop | Out-Null',
          'Set-Location -LiteralPath "$download" -ErrorAction Stop',
          '$zip = "beyin-v3-$version.zip"',
          '$base = "https://github.com/avenoxai/avenoxbeyin/releases/download/v$version"',
          'Get-Location',
        ].join('\n') : [
          'if printf "%s\\n" "$version" | grep -Eq "^[0-9]+\\.[0-9]+\\.[0-9]+$"; then',
          '  download=$(mktemp -d "${TMPDIR:-/tmp}/beyin-v3.XXXXXXXX") && cd "$download" &&',
          '    zip="beyin-v3-$version.zip" && base="https://github.com/avenoxai/avenoxbeyin/releases/download/v$version" && pwd',
          'else',
          '  printf "Surum bicimi X.Y.Z olmali\\n" >&2',
          'fi',
        ].join('\n'), 'Sürümü kontrol eder, boş bir geçici klasör oluşturur ve terminali oraya geçirir. ZIP ve SHA-256 dosyaları bu klasörde duracak.', windows ? 'C:\\Users\\Kullanici\\AppData\\Local\\Temp\\beyin-v3-…' : (os === 'macos' ? '/var/folders/…/T/beyin-v3.abc12345' : '/tmp/beyin-v3.abc12345')),
        command('Geçici indirme klasörü', windows ? [
          'Set-Location -LiteralPath "$download" -ErrorAction Stop',
          'Invoke-WebRequest -UseBasicParsing -Uri "$base/$zip" -OutFile "$zip" -ErrorAction Stop',
          'Invoke-WebRequest -UseBasicParsing -Uri "$base/$zip.sha256" -OutFile "$zip.sha256" -ErrorAction Stop',
          'Get-ChildItem -Name',
        ].join('\n') : [
          'cd "$download" &&',
          '  curl -fLsS "$base/$zip" -o "$zip" &&',
          '  curl -fLsS "$base/$zip.sha256" -o "$zip.sha256" &&',
          '  ls -1',
        ].join('\n'), 'ZIP’i ve karşılaştırmada kullanılacak SHA-256 dosyasını indirir. Dosya listesinde ikisi de görünmeli.', 'beyin-v3-3.20.0.zip\nbeyin-v3-3.20.0.zip.sha256'),
        command('Geçici indirme klasörü', windows ? [
          'Set-Location -LiteralPath "$download" -ErrorAction Stop',
          '$actual = (Get-FileHash -LiteralPath "$zip" -Algorithm SHA256 -ErrorAction Stop).Hash',
          '$expected = ((Get-Content -LiteralPath "$zip.sha256" -Raw -ErrorAction Stop).Trim() -split "\\s+")[0]',
          '"Hesaplanan: $actual"',
          '"Resmi:      $expected"',
          archiveGuard,
          '"SHA-256 eslesti"',
        ].join('\n') : [
          'cd "$download" &&',
          '  hash_line=$(' + (os === 'macos' ? 'shasum -a 256' : 'sha256sum') + ' "$zip") &&',
          '  actual=$(printf "%s\\n" "$hash_line" | awk \'{print $1}\') &&',
          '  expected=$(awk \'NR == 1 {print tolower($1)}\' "$zip.sha256") &&',
          '  printf "Hesaplanan: %s\\nResmi:      %s\\n" "$actual" "$expected" &&',
          '  { (' + archiveGuard + ') && printf "SHA-256 eslesti\\n" || printf "SHA-256 uyusmuyor\\n" >&2; }',
        ].join('\n'), 'ZIP’in özetini hesaplar, resmî .sha256 dosyasındaki ilk alanla karşılaştırır. Harflerin büyük/küçük yazılması sonucu değiştirmez.', 'Hesaplanan: 3a049fea115543afb79a8c421dd0f4b692cb2b00736849b5c72c94094a661b6f\nResmi:      3a049fea115543afb79a8c421dd0f4b692cb2b00736849b5c72c94094a661b6f\nSHA-256 eslesti'),
      ],
      troubleshooting: [
        { symptom: windows ? 'Invoke-WebRequest : The remote server returned an error: (404) Not Found.' : 'curl: (22) The requested URL returned error: 404', fix: 'Latest etiketini ve aynı sürüme ait iki Assets dosyasını tekrar kontrol et. Gerekirse hazırlık bloğuyla temiz bir geçici klasör açıp doğru sürümü gir. Tarayıcıdan indirirsen iki dosyayı ilk bloğun yazdırdığı klasöre özgün adlarıyla kaydet ve SHA-256 bloğundan devam et.' },
        { symptom: 'SHA-256 uyusmuyor', fix: 'Bu rehberin karşılaştırma hatasıdır. Arşivi açma ve kurucuyu çalıştırma. Resmî sayfadan iki dosyayı aynı sürüm için yeniden indir. Eşleşme olmadan ilerleme.' },
        { symptom: windows ? 'Get-Content : Cannot find path … because it does not exist.' : 'awk: cannot open …zip.sha256 (No such file or directory)', fix: 'Dosya listesini kontrol et. .sha256 dosyasının arşivle aynı klasörde, tam adıyla durması gerekir. Tarayıcı .txt veya (1) eklediyse özgün dosya adını kullan.' },
      ],
      links: [{ label: 'Son kararlı sürüm ve Assets dosyaları', url: RELEASE_PAGE }, { label: 'Avenox SHA-256 ve paket kuralları', url: AGENT_GUIDE }],
    },
    {
      id: id(3),
      stageLabel: 'Paketi aç ve kur',
      title: 'Paketi aç, kasayı hazırla ve kurucuyu çalıştır',
      whyItMatters: 'Terminal, scripts/install_v3.py göreli yolunu bulunduğu klasörün içinde arar. Terminal paket kökünde durur. --vault değeri kurulumun yazılacağı kasa yoludur.',
      instructions: [
        'Arşivi aşağıdaki blokla geçici indirme klasörünün içindeki paket klasörüne çıkar. Blok önce ZIP özetini tekrar karşılaştırır. Sonra terminali paket köküne alır ve manifest.json ile scripts/install_v3.py dosyalarını kontrol eder.',
        'İkinci blok örnekteki kasa klasörünü kullanıcı ana dizininde oluşturur. Mevcut bir Obsidian kasasını kullanacaksan yalnız değişken atamasını mevcut kasanın tam yoluyla değiştir. Boşluk içeren yolu da tırnak içinde bırak.',
        'Mevcut bir Beyin kurulumun varsa önce notlarını yedekle. Mevcut V3 için kasa kökündeki beyin.py ile resmî güncelleme yolunu izle. Eski V1/V2 için resmî geçiş rehberine göre önce kurucu planını incele.',
        'Kurucuyu çalıştırınca JSON çıktısında status: installed, companion durumu ve skills.conflicts alanını kontrol et. trust_review_required: true istemcide bir inceleme beklediğini gösterir.',
      ],
      commands: [
        command('Geçici indirme klasörü → paket kökü', windows ? [
          'Set-Location -LiteralPath "$download" -ErrorAction Stop',
          '$actual = (Get-FileHash -LiteralPath "$zip" -Algorithm SHA256 -ErrorAction Stop).Hash',
          '$expected = ((Get-Content -LiteralPath "$zip.sha256" -Raw -ErrorAction Stop).Trim() -split "\\s+")[0]',
          archiveGuard,
          '$package = Join-Path "$download" "paket"',
          'Expand-Archive -LiteralPath "$zip" -DestinationPath "$package" -ErrorAction Stop',
          'Set-Location -LiteralPath "$package" -ErrorAction Stop',
          'Get-Location',
          'Test-Path -LiteralPath ./manifest.json -PathType Leaf',
          'Test-Path -LiteralPath ./scripts/install_v3.py -PathType Leaf',
        ].join('\n') : [
          'cd "$download" &&',
          '  hash_line=$(' + (os === 'macos' ? 'shasum -a 256' : 'sha256sum') + ' "$zip") &&',
          '  actual=$(printf "%s\\n" "$hash_line" | awk \'{print $1}\') &&',
          '  expected=$(awk \'NR == 1 {print tolower($1)}\' "$zip.sha256") &&',
          '  (' + archiveGuard + ') &&',
          '  package="$download/paket" &&',
          '  python3 -m zipfile -e "$zip" "$package" &&',
          '  cd "$package" && pwd &&',
          '  test -f ./manifest.json && printf "manifest.json bulundu\\n" &&',
          '  test -f ./scripts/install_v3.py && printf "scripts/install_v3.py bulundu\\n"',
        ].join('\n'), 'Paketi açar. Windows’ta iki True, macOS ve Linux’ta iki bulundu satırını birlikte gör. Eksikse kurulum komutuna geçme.', windows ? '…\\beyin-v3-…\\paket\nTrue\nTrue' : '…/beyin-v3.abc12345/paket\nmanifest.json bulundu\nscripts/install_v3.py bulundu'),
        command('Paket kökünde kal', windows ? [
          "$vaultPath = Join-Path $env:USERPROFILE '" + escaped + "'",
          'New-Item -ItemType Directory -Path "$vaultPath" -Force -ErrorAction Stop | Out-Null',
          '"Kasa: $vaultPath"',
          'Get-Location',
        ].join('\n') : [
          'vault_path="$HOME"/\'' + escaped + "'",
          'mkdir -p "$vault_path" && printf "Kasa: %s\\n" "$vault_path" && pwd',
        ].join('\n'), 'Kasa klasörünü hazırlar ve yolunu gösterir. Var olan klasörün içindeki notları değiştirmez. Son satır terminalin hâlâ paket kökünde olduğunu gösterir.', 'Kasa: ' + sampleVault + '\n…' + (windows ? '\\paket' : '/paket')),
        command('Paket kökünde · yalnız yeni kurulum', windows ? [
          'Set-Location -LiteralPath "$package" -ErrorAction Stop',
          'if (-not (Test-Path -LiteralPath ./manifest.json -PathType Leaf) -or -not (Test-Path -LiteralPath ./scripts/install_v3.py -PathType Leaf)) { throw "Paket dosyalari eksik" }',
          'if (-not (Test-Path -LiteralPath "$vaultPath" -PathType Container)) { throw "Kasa klasoru eksik" }',
          'if (Test-Path -LiteralPath (Join-Path "$vaultPath" ".beyin-version")) { throw "Mevcut kurulum var. Resmi guncelleme/gecis rehberini kullan." }',
          py + ' scripts/install_v3.py --vault "$vaultPath"',
        ].join('\n') : [
          'cd "$package" && test -f ./manifest.json && test -f ./scripts/install_v3.py && test -d "$vault_path" &&',
          '  if test -e "$vault_path/.beyin-version"; then',
          '    printf "Mevcut kurulum var. Resmi guncelleme/gecis rehberini kullan.\\n" >&2',
          '  else',
          '    python3 scripts/install_v3.py --vault "$vault_path"',
          '  fi',
        ].join('\n'), 'Paket içindeki Python betiğini çalıştırır. --vault kurucunun dosyalarını yerleştireceği hedefi belirtir. Başarı çıktısında dosya sayısı işletim sistemine göre değişebilir.', '{"status": "installed", "files": 88, "trust_review_required": true, …\n "companion": {"status": "initialized", …}, "skills": {…, "conflicts": [], …}}'),
        command('Paket kökünden → kasa köküne', enterVault, 'Kurulumdan sonra terminali kasaya geçirir. Sağlık ve tercih komutları buradan çalışır.', sampleVault + '\n' + (windows ? 'True' : 'beyin.py bulundu')),
      ],
      troubleshooting: [
        { symptom: exeError + ": can't open file '" + sampleVault + (windows ? '\\scripts\\install_v3.py' : '/scripts/install_v3.py') + "': [Errno 2] No such file or directory", fix: 'Yolun başı kasayı gösteriyorsa yanlış klasördesin. Paket kökünde scripts/install_v3.py kontrolü yap, sonra aynı paket kökünden hedef kasa yoluyla kur. Yol zaten paketi gösteriyorsa doğru ZIP’in açıldığını ve bir alt klasöre inilmesi gerekip gerekmediğini denetle.' },
        { symptom: windows ? 'Expand-Archive … End of Central Directory record could not be found.' : 'zipfile.BadZipFile: File is not a zip file', fix: 'Geçici indirme klasörünü yeniden oluştur ve iki resmî dosyayı tekrar indir. Dosya adını ve SHA-256 eşleşmesini kontrol et. macOS Safari arşivi kendi açtıysa Safari ayarlarında güvenli dosyaları otomatik açmayı kapat veya rehberdeki curl indirmesini kullan.' },
        { symptom: windows ? 'PermissionError: [WinError 5] Access is denied' : 'PermissionError: [Errno 13] Permission denied', fix: 'Kasa ve geçici klasörün kullanıcı hesabına yazılabilir olduğundan emin ol. Örnekteki kullanıcı ana dizinini kullan. macOS erişim penceresi açarsa yalnız seçtiğin klasörün erişimini değerlendir. root veya yönetici terminaliyle izinleri atlama.' },
        { symptom: '{"error": "ValueError", "message": "Customized legacy runner requires review: …"}', fix: 'Eski kurulumda özelleştirilmiş bir dosya bulundu. İlgili dosyayı koru, yedek al ve Avenox V2 geçiş belgesindeki plan ve inceleme akışını izle.' },
      ],
      links: [
        { label: 'Resmî güncelleme ve kurtarma', url: AVENOX + '/blob/main/docs/v3/UPDATE.md' },
        { label: 'Eski V2 kurulumundan geçiş', url: AVENOX + '/blob/main/docs/v3/MIGRATION.md' },
      ],
    },
    {
      id: id(4),
      stageLabel: 'Durumu oku ve bağla',
      title: 'Doctor ve preferences çıktısını oku, kasayı istemcide aç',
      whyItMatters: 'Doctor yerel kurulumun ve gözlemlenen olayların durumunu gösterir. Preferences etkin ayarları okur. Bu iki komutu değiştirme seçeneği vermeden çalıştır.',
      instructions: [
        'Otomatik kurulum yaptıysan terminali kasa köküne al. Bu bölümde açılmış pakete ihtiyaç yok. Aşağıdaki ilk yolda beyin.py bulunduğunu doğrula.',
        agent === 'codex'
          ? (os === 'linux'
            ? 'Codex CLI’ı resmî kılavuzdan kur ve hesabına giriş yap. Terminalde kasa köküne geçip codex çalıştır. Yerel çalışma alanı olarak kasanın tam yolunu doğrula.'
            : 'ChatGPT masaüstü uygulamasında Codex’e geç. Kenar çubuğundaki proje ekleme veya klasör açma seçeneğiyle kasa kökünü seç. Yerel sohbet aç ve çalışma alanına kasa klasörünü bağla. Windows’ta klasör seçicinin adres satırına, macOS’ta ⌘+Shift+G penceresine terminalde gördüğün tam kasa yolunu yapıştır. CLI seçeneğinde kasa kökünden codex çalıştır.')
          : (agent === 'claude'
            ? 'Claude Code’u resmî kurulum belgesinden kur. Terminalde kasa köküne geç, claude çalıştır ve açılan çalışma alanının kasa olduğunu doğrula.'
            : 'Antigravity’yi resmî kurulum sayfasından kur. Projects bölümünde yerel proje olarak kasayı aç ve seçilen kökü kontrol et.'),
        agent === 'codex'
          ? 'Codex klasör güveni isterse gösterilen mutlak yolu kontrol et. Hook incelemesi ayrı bir adımdır. Masaüstünde “Review hooks” uyarısını veya Ayarlar → Hooks ekranını kullan. CLI’da Codex istemine /hooks yaz. .codex/hooks.json kaynağını, komutları ve ilgili Python yolunu incele. Kurduğun kasaya ait tanımları tanıyorsan onayla. Sonra aynı yerel projede yeni sohbet aç. Güncelleme tanımları değiştirirse incelemeyi tekrarla.'
          : 'İstemci klasör güveni isterse gösterilen yolu incele, kendi kasa klasörünü onayla ve aynı klasörde yeni bir oturum aç. Claude Code’da /hooks ekranı yüklü tanımları incelemek için kullanılabilir.',
      ],
      commands: [
        command('Herhangi bir klasör', windows ? 'Get-Location\nTest-Path -LiteralPath ./beyin.py -PathType Leaf' : 'pwd\ntest -f ./beyin.py && printf "beyin.py bulundu\\n"', 'Kasa kökünde durduğunu kontrol et. Yeni terminalde kasa yoluna Windows’ta Set-Location -LiteralPath, macOS/Linux’ta cd komutuyla geç. Tam yolu çift tırnağa al.', sampleVault + '\n' + (windows ? 'True' : 'beyin.py bulundu')),
        command('Kasa kökü', py + ' beyin.py doctor --human', 'Kurulu sürümü, hook olaylarını, iş kuyruğunu ve gerekli incelemeleri okunabilir biçimde gösterir.', 'Beyin 3.20.0\nHenuz gercek istemci oturumu gozlenmedi.\nBekleyen is: 0\ncodex: henuz dogrulanmadi\n…\nJev: kapali'),
        command('Kasa kökü', py + ' beyin.py preferences --human', 'Argümanla ayar değiştirmediğin sürece etkin tercihleri gösterir.', 'Otomatik kontrol: acik\nKontrol araligi: 0 dakika (0 = her olay)\nOtomatik baglam: turn\nBaglam ust siniri: 5000 karakter\nSir suzgeci: kapali\n…'),
        command('Kasa kökü · ayrıntı gerektiğinde', py + ' beyin.py doctor --json\n' + py + ' beyin.py preferences --json', 'İlk komut sağlık alanlarını, ikinci komut tercih alanlarını JSON olarak gösterir. Kendi çıktında yerel yollar bulunabilir.', '"pending_events": 0\n"status": "never_seen"\n…\n"status": "current"\n"auto_sync": true'),
        ...(agent !== 'antigravity' ? [
          command('Herhangi bir klasör · istemci sürümü', (agent === 'codex' ? 'codex' : 'claude') + ' --version', 'Komut satırı istemcisi kuruluysa sürümünü gösterir. Yalnız masaüstü arayüzüyle ilerliyorsan bu kontrolü geçebilirsin.', agent === 'codex' ? 'codex-cli <kurulu sürüm>' : '<kurulu sürüm> (Claude Code)'),
          command('Kasa kökü · istemciyi başlat', agent === 'codex' ? 'codex' : 'claude', 'Terminalden etkileşimli istemciyi açar. Giriş istenirse giriş yap ve görünen çalışma alanını doğrula.', 'İstemci açılır ve komut istemi yerine sohbet giriş alanı görünür.'),
        ] : []),
      ],
      troubleshooting: [
        { symptom: exeError + ": can't open file '…/beyin.py': [Errno 2] No such file or directory", fix: 'Paket kökünden çıkıp kasa köküne geç. Orada da dosya yoksa önce kurucunun status ve hedefini kontrol et.' },
        { symptom: 'Henuz gercek istemci oturumu gozlenmedi.', fix: 'İlk açılış öncesinde beklenir. Kendi istemcin için kasa yolunu, klasör güvenini ve hook onayını kontrol et. Yeni bir yerel sohbet açıp bir mesaj gönder, sonra doctor’u yine çalıştır. Kullanmadığın istemciler için bir işlem gerekmez.' },
        { symptom: 'Hook yollari baska bir kuruluma isaret ediyor (… eski yol).', fix: 'Kasayı ya da Python’u taşıdıysan önce doğru kasa ve yerel çalışma durumu yolunu kontrol et. Kurulu CLI’ın doctor çıktısında önerilen hook-reconcile komutunu kasada çalıştır ve güncellenen tanımları istemcide yeniden incele.' },
      ],
      links: [
        { label: 'Avenox istemci davranışı ve testleri', url: AVENOX + '/blob/v3.20.0/docs/v3/LIVE-CLIENTS.md' },
        { label: 'Codex yerel proje kılavuzu', url: 'https://learn.chatgpt.com/docs/app' },
        { label: 'Codex CLI kurulumu', url: 'https://learn.chatgpt.com/docs/codex/cli' },
        { label: 'OpenAI hook inceleme kılavuzu', url: 'https://learn.chatgpt.com/docs/hooks' },
        ...(agent === 'claude' ? [{ label: 'Claude Code resmî kurulumu', url: 'https://code.claude.com/docs/en/setup' }] : []),
        ...(agent === 'antigravity' ? [{ label: 'Antigravity resmî indirmeleri', url: 'https://antigravity.google/download' }] : []),
      ],
    },
    {
      id: id(5),
      stageLabel: 'Tanış ve hatırla',
      title: 'İlk kaydı oluştur ve yeni oturumdan bul',
      whyItMatters: 'Terminalde başarılı arama, yerel indeksin çalıştığını gösterir. Aynı yerel çalışma alanında ayrı bir sohbetten değeri ve kaynak yolu bulursan oturumlar arası geri okumayı da sınamış olursun.',
      instructions: [
        'A oturumu olarak kasada bir sohbet aç. İlk mesajı gönder. Örneğin “Sana nasıl hitap edeyim?”, “Bu kasada ne üzerinde çalışıyorsun?” ve “Yanıtları nasıl tercih edersin?” soruları gelebilir. Yalnız paylaşmak istediğin bilgileri ver. Mevcut profilin varsa ajan onu kullanabilir.',
        'Kendine bir test konusu ve rastgele bir kod seç. Kodu yalnız A oturumuna ver. İkinci mesajı kendi değerinle düzenle. Ajanın verdiği Markdown yolunu aç, başlık ve kodu dosyada kontrol et.',
        'Kasa terminalinde sync ve context bloklarını uygula. Sonuçta değeri ve records içindeki source yolunu eşleştir. Arama boş dönerse doğru kasada olduğunu ve notun notes/ veya knowledge/ altında indekslenebilir olduğunu kontrol et.',
        'B oturumu için aynı çalışma alanını seç ve Yeni sohbet aç. Eski sohbeti sürdürme, dallandırma veya kopyalama. Son soruyu gönder. Yanıtta test kodu ve A oturumundan kaydettiğin Markdown yolu birlikte çıkmalı.',
        'Otomatik açılış bağlamını ayrıca sınamak istersen B oturumundan ayrı, yeni bir sohbet aç. Aşağıdaki son soruyu “Yanıtı yalnız açılışta eklenen bağlamdan ver, araç çalıştırma ve dosya okuma” ekiyle sor. Avenox testinde Codex Desktop’ta otomatik açılış bağlamı teslim edilmedi, CLI kontrolünde teslim edildi. Skill ile geri okuma çalışıyorsa bunu ayrı bir sonuç olarak kaydet.',
      ],
      commands: [
        message('A oturumu · tanışma', BEYIN_INVOCATIONS[agent] + ' Beyin becerisini kullan. Mevcut profilim boşsa beni tanımak için en fazla üç kısa soru sor. Yanıtlarımı mevcut companion klasöründeki Core.md dosyasına kaydet ve dosyanın yolunu göster.', 'Ajan soruları sorar veya mevcut profili bulur. Yanıtlar tamamlanınca ilgili Core.md yolunu verir. Kurucu companion için needs_attention bildirdiyse mevcut profili belirlemeden ikinci bir klasör açma.'),
        message('A oturumu · test kaydı', BEYIN_INVOCATIONS[agent] + ' “Kurulum hafıza deneyi” başlıklı bir not oluştur. Deney kodu olarak buraya kendi benzersiz kodumu yazacağım. Beyin note-create yolunu kullan, notes/ veya knowledge/ altında kaydet ve tam kaynak yolunu söyle.', 'Örneğin notes/kurulum-hafiza-deneyi.md yolu ve dosyanın içinde kendi seçtiğin kod.'),
        command('Kasa kökü · indeksi güncelle', py + ' beyin.py sync --json', 'Markdown kaynaklarını yerel arama indeksiyle eşitler.', '{"status": "succeeded", "indexed": …, "warnings": [], "conflicts": []}'),
        command('Kasa kökü · kaynağı ara', py + ' beyin.py context "Kurulum hafıza deneyi" --json', 'Notun başlığıyla arar. Yanıt içinde records, source ve içerik alanlarını kontrol et.', '{"records": […], "citations": […], "abstained": false, …}'),
        message('B oturumu · hatırlama sorusu', BEYIN_INVOCATIONS[agent] + ' Önceki oturumda kaydettiğim Kurulum hafıza deneyi notunu Beyin context aramasıyla bul. Deney kodunu ve sonucun kaynak Markdown yolunu yaz. Bir kayıt bulamazsan açıkça söyle.', 'Seçtiğin kod + diskteki aynı Markdown kaynak yolu.'),
      ],
      troubleshooting: [
        { symptom: '"records": [], "abstained": true', fix: 'Yerel arama çalıştı ama eşleşme bulamadı. Başlığı ve kasa kökünü kontrol et, not özel veya indeks dışıysa hassas bilgi içermeyen yeni bir test notu oluştur, sync ve context’i tekrar dene.' },
        { symptom: 'Codex yeni sohbette değeri buldu ancak kaynak yolu veremedi.', fix: 'Ajanın tahminini başarı sayma. Aynı kasa kökünde context komutunu çalıştırmasını ve source yolunu göstermesini iste. Dosyanın içeriğini sonuçla karşılaştır.' },
      ],
      links: [{ label: 'Avenox ilk tanışma ve gerçek geri okuma', url: AGENT_GUIDE + '#5-kullanici-ile-tanis-ve-gercek-geri-okuma-yap' }],
    },
  ];
}

