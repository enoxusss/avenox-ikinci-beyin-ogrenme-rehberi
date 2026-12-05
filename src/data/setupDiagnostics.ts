import { AVENOX } from './setupSteps';

export type DiagnosticLevel = 'normal' | 'warning' | 'error';

export const DIAGNOSTIC_LEVELS: Record<DiagnosticLevel, string> = {
  normal: 'Bilgi / ayar',
  warning: 'İncele',
  error: 'Düzelt ve tekrar dene',
};

export interface Diagnostic {
  line: string;
  level: DiagnosticLevel;
  meaning: string;
}

export const DOCTOR: Diagnostic[] = [
  { line: 'Beyin 3.20.0', level: 'normal', meaning: 'Bu kasa kökünde kurulu Beyin sürümü. İlk kurulumda indirdiğin sürümle karşılaştır.' },
  { line: 'Henuz gercek istemci oturumu gozlenmedi. / never_seen', level: 'normal', meaning: 'Motor henüz gerçek istemci olayı kaydetmemiş. Yeni kasada beklenir. Yerel sohbet açıp bir mesaj gönder. Aynı satır kalırsa kullandığın istemcinin çalışma alanı ve hook güveni adımlarını kontrol et.' },
  { line: 'codex: henuz dogrulanmadi / codex: olay goruldu', level: 'normal', meaning: 'Her istemci ayrı ölçülür. Kullandığın istemciye odaklan. Olay görüldü ifadesi olay metadatasını doğrular. Notun yeni oturumda doğru okunduğunu bir sonraki adımda sına.' },
  { line: 'Bekleyen is: 0 / pending_events / acknowledged_events', level: 'normal', meaning: 'İlk sayı kuyrukta kalan yerel olayları, ikinci sayaç işlenmiş olayları gösterir. Yeni kasada 0 normaldir.' },
  { line: 'Bekleyen isler var. / pending', level: 'warning', meaning: 'Olaylar sırada. Biraz bekle ve doctor’u tekrar çalıştır. Sayı düşmüyorsa hook-error.json, hook-health.json ve state_location alanlarına bak. İndeksi ayrıca kasa kökünde sync ile yenileyebilirsin.' },
  { line: 'Oturum olaylari gozleniyor. / observed_metadata', level: 'normal', meaning: 'Yerel motor en az bir olay işlemiş. Oturumlar arası sonucu kaynaklı geri okuma ile ayrıca doğrula.' },
  { line: 'Jev: kapali / automatic_model_calls: false', level: 'normal', meaning: 'İsteğe bağlı Jev danışmanı kapalı. İlk kurulum için bu beklenir. Ajanın normal sohbet trafiği ve ona eklenen bağlam ayrı işler.' },
  { line: 'Son bilgi damitmasi: henuz kavram notu damitilmadi (toplam 0 makbuz)', level: 'normal', meaning: 'Henüz kalıcı bir kavram notu damıtılmamış. Makbuzlar ajan tarafından kaydedilen iş sonuçlarıdır. Kapsam oranı ve receipt-gaps alanı kullanımla oluşur. Her sohbetin makbuz üretmesi gerekmez.' },
  { line: 'Kok siniri (bilgi): vault kokunde .obsidian yok', level: 'normal', meaning: 'Obsidian isteğe bağlı. Kullanıyorsan uygulamada klasör olarak tam kasa kökünü aç. Üst klasörde .obsidian bulunması, kasa içinde kod deposu veya yedek bulunması gibi diğer kök sınırı satırlarını yol bazında incele.' },
  { line: 'Yedek (bilgi): Bu kasanin ikinci kopyasi dogrulanamadi', level: 'normal', meaning: 'Doctor geri yüklenebilir bir ikinci kopyayı doğrulayamıyor. Git uzak adresi bile tek başına yedek kanıtı sayılmaz. Bir kopya alıp gerektiğinde açabildiğini kontrol et.' },
  { line: 'Git kurulum dosyasi kontrolu (bilgi): skipped (not_git_repository)', level: 'normal', meaning: 'Kasa Git deposu olmadığı için makineye özel dosya denetimi atlanmış. Git’siz kurulumda olağan. receipt_line_endings: not_applicable aynı nedenle görülebilir.' },
  { line: 'Surum kontrolu henuz yapilmadi. / updates: unknown', level: 'normal', meaning: 'Yerel sürüm biliniyor ancak GitHub’daki son sürüm henüz ölçülmemiş. İstersen kasa kökünde update --check ile yalnız sürüm bilgisine bak. Ağ hatasında kurulu sürüm çalışmaya devam edebilir.' },
  { line: 'state_location / hook_paths: ok', level: 'normal', meaning: 'Yerel çalışma alanı yolunu ve bilinen hook yollarını gösterir. SQLite kasa dışında durur. Yol kontrolü, istemcinin tanımı onayladığını veya hook’un gerçekten çalıştığını göstermez.' },
  { line: '[], null, false, 0 / scheduled_check: never_run', level: 'normal', meaning: 'Sırasıyla boş liste, henüz değer yok, kapalı veya yanlış ve sıfır anlamına gelir. Çakışma listesinde boşluk, hook hata dosyasında null veya henüz denetim koşmamış olması ilk kurulumda olağan.' },
  { line: 'Haric tutulan bilesenler / Haric tutma degisikligi bekliyor', level: 'normal', meaning: 'İlk satır uygulanmış bileşen seçimini, ikincisi sonraki kurulum ya da güncellemede uygulanacak tercihi gösterir. Kullandığın istemcinin adaptörü hariçse kurulumu planlarken onu dahil et.' },
  { line: 'Yerel indeks / index_exclusions / Arsiv kapsami', level: 'normal', meaning: 'İndeksin disk alanı, kapsam dışı klasörler ve arşivde hâlâ aranabilen kaynaklar. Kapsam geniş görünüyorsa önce listelenen yolları doğrula.' },
  { line: 'instruction_references / supersedes / review / closed_tasks', level: 'warning', meaning: 'Kırık talimat bağlantıları, eksik değiştirme hedefleri, inceleme tarihi gelen veya geçersiz tarihli notlar ve eski kapanmış görevler. Sıfır olağan. Bulgu varsa adı verilen dosyayı açıp ilgili bağlantıyı, tarihi veya görev durumunu kontrol et.' },
  { line: 'Hafiza hijyeni / Kurallar.md acilista kirpiliyor', level: 'warning', meaning: 'Dosya uzunluğu uyarısı veya açılış bütçesine sığmayan içerik. Kuralları kısaltabilir ya da ayrıntıyı bağlantılı bir nota alabilirsin. Companion arşivlemesini yapmadan önce dosya ve sınırı incele.' },
  { line: 'setup_summary.warnings / Sir suzgeci: kapali', level: 'warning', meaning: 'Otomatik bağlam açıksa seçilen not parçaları ajanın modeline gidebilir. Sır süzgeci kapalıyken bu uyarı beklenir. Hassas notları kapsam dışında tut. İstersen kasa kökünde preferences --secret-filter on ile yaygın sır biçimlerini maskele.' },
  { line: 'Kontrol gerektiren bir sorun var. / needs_attention', level: 'error', meaning: 'Alt satırları ve doctor --json çıktısını incele. Bu özet tek başına nedeni söylemez. Durum, hook yolu, eşitleme, skill çakışması, kaynak güvenilirliği veya proje kapsamı bulgusu olabilir. Yalnız çıkış koduyla sağlıklı kararı verme.' },
  { line: 'Hook yollari baska bir kuruluma isaret ediyor / hook_paths: stale', level: 'error', meaning: 'Hook eski Python veya kasa yoluna bağlı olabilir. Önce state_location ve kasa kökünü doğrula. Kasa kökünde beyin.py hook-reconcile komutunu uygun Python ile çalıştır. Codex’te değişen tanımları inceleyip yeni sohbet aç.' },
  { line: 'hook-error.json / sync: conflict veya degraded', level: 'error', meaning: 'Hook veya kaynak eşitlemesi gerçek bir sorun bildirmiş. Hata alanındaki dosya yoluna ve izinlere bak. Kasa kökünde sync --json çalıştır, listelenen çakışmayı veya erişim sorununu gider ve yeniden ölç.' },
  { line: 'Skill kopyalari ayristi / Talimat celiskisi', level: 'error', meaning: 'Skill kopyaları veya eski V2 talimatları çakışıyor. Doctor’un verdiği dosyaları karşılaştır, her iki sürümü yedekle ve doğru içeriği koruyarak uzlaştır. skill_unmanaged tek başına bilgi satırıdır.' },
  { line: 'Receipt gorunumu cakismasi / receipt_view_conflicts', level: 'warning', meaning: 'Üretilen günlük görünümünün düzenlenmiş bir kopyası korunuyor. Doctor’daki kaynakları incele. Beklenen değişiklikse resmî tercihler rehberindeki sync --recover-views işlemi düzenlemeyi arşivleyip görünümü yeniden üretir.' },
  { line: 'task_completion / validity / Proje kapsamlari gecersiz', level: 'error', meaning: 'Sıkı görev doğrulama, reddedilmiş kaynağa dayanan not veya proje kapsamı hatası bildirilebilir. Sayılar sıfırsa işlem gerekmez. Bulgu varsa adı verilen kayıt, dayanak ve kapsam yolunu inceleyip düzelt.' },
  { line: 'recovery_required / Pending installation', level: 'error', meaning: 'Kurulum ya da güncelleme işlemi yarıda kalmış. Hedefi ve mevcut yedeği doğrula. Kurulu beyin.py erişilebiliyorsa resmî rehberdeki recover veya rollback akışını kullan. Kasa ya da state dosyalarını silme.' },
  { line: 'companion: needs_attention / skills.conflicts', level: 'warning', meaning: 'Kurucu çıktısındaki companion veya skill bulguları. Kullanıcı profili için mevcut Core.md veya Soul.md adaylarını incele. Yeni kimlik klasörü açmadan hangi dosyanın kullanılacağını belirle. Çakışan skill kopyalarını koru.' },
];

export const PREFERENCES: Diagnostic[] = [
  { line: 'Otomatik kontrol: acik / auto_sync: true', level: 'normal', meaning: 'Yerel denetim istemci olaylarıyla tetiklenebilir. Kapalıysa kasa terminalinden sync çalıştırabilirsin.' },
  { line: 'Kontrol araligi: 0 dakika (0 = her olay)', level: 'normal', meaning: '0 zaman aralığı kısıtını kaldırır. Her uygun olayda denetim yapılabilir. Kapalı uygulamayı uyandıran bir sistem zamanlayıcısı kurulmaz.' },
  { line: 'Otomatik baglam: turn / session / off', level: 'normal', meaning: 'turn uygun tur ve açılış olaylarında, session yalnız oturum başlangıcında ek bağlam kullanır. off otomatik bağlamı kapatır. Yerel context araması ayrıca kullanılabilir. İstemci hook desteği ve güveni gerekir.' },
  { line: 'Baglam ust siniri: 5000 karakter', level: 'normal', meaning: 'Eklenen hook bağlamının karakter bütçesi. Token kotası veya not dosyası boyutu ölçüsü değildir.' },
  { line: 'Sir suzgeci: kapali', level: 'normal', meaning: 'Yeni kurulumda kapalıdır. Açıldığında bazı yazma işlemlerinde yaygın sır biçimlerini maskeler. Eski notları temizlemez ve tüm sırları yakalamaz.' },
  { line: 'Surum bildirimi: acik', level: 'normal', meaning: 'Avenox GitHub sürüm bilgisine günde en çok bir kez bakabilir. Bu kontrol notları göndermez veya kendiliğinden güncelleme yapmaz.' },
  { line: 'Proje oturum basi baglami: kapali', level: 'normal', meaning: 'Vault dışı, seçilmiş projelere yönelik isteğe bağlı köprü ayarı. Kasayı doğrudan açtığın ilk kurulumda kapalı kalabilir.' },
  { line: 'Daily duzeni: v3 (daily/v3/YYYY-MM-DD.md)', level: 'normal', meaning: 'Üretilen günlük makbuz görünümünün yolu. flat seçeneği görünümü doğrudan daily/ altında üretir. Değişiklik bir sonraki sync ile uygulanır.' },
  { line: 'Oturum basi hafiza baglami: baglam ust siniri kadar', level: 'normal', meaning: 'Oturum başı için ayrı limit yok. Genel bağlam üst sınırı kullanılır. companion_context.context_chars: 0 bu davranışı ifade eder.' },
  { line: 'Hafiza dosyasi siniri, Last-Session.md: 3000 karakter / Threads.md: 8000 karakter', level: 'normal', meaning: 'Oturum kartları ve açık konular için varsayılan hijyen sınırları. Bunlar birer ayar satırıdır. Gerçek aşım varsa doctor dosyayı ve ölçülen uzunluğu bildirir.' },
  { line: 'Hijyen sinyalleri (varsayilan kapali)', level: 'normal', meaning: 'Uzun not, klasör düzeni ve kalıcı bilgiye terfi önerilerinin ayarları. Kapalı olmaları beklenir.' },
  { line: 'Gelen kutusu raporu (varsayilan kapali): kapali', level: 'normal', meaning: 'Gelen kutusundaki notları raporlayan isteğe bağlı özellik. Not alma veya manuel aramayla ilgili sorun göstermez.' },
  { line: 'Paralel oturum bildirimi: kapali / Oturum ici tekrar onleme: kapali', level: 'normal', meaning: 'Aynı kasada birden fazla sohbet için işaret ve tek sohbette bağlam tekrarını azaltma ayarları. İlk test için ikisi de gerekmez.' },
  { line: 'Yerel kontroller model cagirmaz. Zamanlayici kurulmaz.', level: 'normal', meaning: 'Preferences ve yerel eşitleme bir model çağrısı gerektirmez. Ajana mesaj gönderdiğinde istemcinin normal model kullanımı sürer.' },
  { line: 'status: current / excluded_components: [] / hermes_platforms', level: 'normal', meaning: 'Tercihler okundu, hariç tutma listesi boş olabilir. Hermes ile ilgili katılımlı ve katılımsız platform listeleri yalnız o istemci için anlamlıdır.' },
  { line: 'Invalid JSON / .beyin-preferences.json / .beyin-daily-layout.json', level: 'error', meaning: 'Komut dosya adını vererek duruyorsa ilgili ayar dosyası okunamıyor veya biçimi geçersiz. Önce kopyasını al. Kasa yolunu ve JSON biçimini doğrula, sonra preferences veya doctor’u tekrar çalıştır.' },
];

export const DIAGNOSTIC_LINKS = [
  { label: 'Avenox tercihler ve varsayılanlar', url: AVENOX + '/blob/v3.20.0/docs/v3/PREFERENCES.md' },
  { label: 'Avenox sağlık ve kurtarma rehberi', url: AVENOX + '/blob/v3.20.0/docs/v3/UPDATE.md' },
  { label: 'Avenox kasa yedeği', url: AVENOX + '/blob/v3.20.0/docs/v3/BACKUP.md' },
];

