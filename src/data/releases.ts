/**
 * Release history of avenoxai/avenoxbeyin, read from the GitHub Releases API on
 * 3 December 2026. Highlights are summarised from each official release note.
 */

export type ReleaseKind = 'stable' | 'unreleased' | 'rfc-closed';

export interface ReleaseEntry {
  version: string;
  date: string;
  kind: ReleaseKind;
  title: string;
  highlights: string[];
  url: string;
  tags: ('kurulum' | 'arama' | 'gizlilik' | 'istemci' | 'yakala' | 'paket' | 'oturum' | 'kopru' | 'bakim')[];
}

const REL = (v: string) => `https://github.com/avenoxai/avenoxbeyin/releases/tag/v${v}`;

export const LATEST_STABLE = '3.20.0';
export const RELEASES_CHECKED = '3 Aralık 2026';

export const RELEASES: ReleaseEntry[] = [
  {
    version: 'main (yayımlanmamış)',
    date: '1–3 Aralık 2026',
    kind: 'unreleased',
    title: 'Main dalındaki isteğe bağlı paketler',
    highlights: [
      '`extras/gorsel-tasarim`: kapak ve sosyal medya görselleri için proje bazında tasarım hafızası.',
      '`extras/ruya`: oturum dökümlerinden onaylı hafıza bakımı önerileri.',
      '`extras/kullanim-paneli`: ham mesaj metni tutmayan yerel token/gecikme paneli.',
      'Bunlar V3.20.0 ZIP’inde yok. Bir sonraki kararlı sürüme kadar “deneysel / yayımlanmamış” say.',
    ],
    url: 'https://github.com/avenoxai/avenoxbeyin/tree/main/extras',
    tags: ['paket'],
  },
  {
    version: '3.20.0',
    date: '1 Aralık 2026',
    kind: 'stable',
    title: 'Oturumda değişen notlar ve geri alma planı',
    highlights: [
      '`session-writes` oturuma göre yazımları listeler. Kayıtlar 30 gün saklanır.',
      '`session-undo` yalnız geri alma planı çıkarır, dosya değiştirmez.',
      'Kapı: `bagla` onay penceresi paylaşımı gösterir. `ayir` sonraki otomatik paylaşımı durdurur.',
      '`context --also` ile iki ifade tek bütçede aranır. `receipt-forget-preview` dosya silmez.',
      'Yeni kurulumlarda `Kurallar-Detay.md`. Gizli değer süzgeci Azure bağlantı dizelerini tanır.',
    ],
    url: REL('3.20.0'),
    tags: ['oturum', 'kopru', 'gizlilik', 'arama'],
  },
  {
    version: '3.19.0',
    date: '30 Kasım 2026',
    kind: 'stable',
    title: 'Gizlilik alanları, sade doctor, Hatırla',
    highlights: [
      '`private: true`, `gizli: evet`, `tags: [private]` artık notu gerçekten gizli yapar.',
      '`doctor --human` Türkçe ve sade, en üstte “Her şey yolunda / N şey var”.',
      'Resmî skill eklerinin yeri: `.agents/skills-local/<skill>.md`.',
      'Köprü ev klasörü ve disk kökünü reddeder. Antigravity GEMINI.md bloğu vault yolunu yazmaz.',
      'Yakala’ya Hatırla (Ctrl+F) ve `recap --human` geldi.',
    ],
    url: REL('3.19.0'),
    tags: ['gizlilik', 'kopru', 'yakala', 'bakim'],
  },
  {
    version: '3.18.0',
    date: '27 Kasım 2026',
    kind: 'stable',
    title: 'Kural sabitleme ve Antigravity tekrar önleme',
    highlights: [
      '`<!-- beyin:pin -->` ile kırpılmaması gereken kural.',
      'Antigravity açılış bağlamı konuşma başına bir kez. Kanca kaydı değişti, güven onayı yeniden istenir.',
      '`unmatched_terms` ve isteğe bağlı çekimserlik (`BEYIN_V3_ABSTAIN_COVERAGE`).',
      'Backtick içindeki gizli değerler yeniden maskelenir (3.16–3.17 açığı).',
    ],
    url: REL('3.18.0'),
    tags: ['oturum', 'istemci', 'gizlilik', 'arama'],
  },
  {
    version: '3.17.0',
    date: '25 Kasım 2026',
    kind: 'stable',
    title: 'veri-cek skill’i',
    highlights: [
      'ChatGPT, Claude veya Gemini’nin bildiklerini soru-cevap turlarıyla beyne taşır.',
      'Yalnız sen adıyla istediğinde başlar. Hook ile tetiklenmez. Panoya yazar, okumaz.',
      'Gerçek sohbet uygulaması hesabıyla uçtan uca henüz denenmedi (sürüm notu).',
    ],
    url: REL('3.17.0'),
    tags: ['paket'],
  },
  {
    version: '3.16.0',
    date: '25 Kasım 2026',
    kind: 'stable',
    title: 'Güncelleme önizlemesi',
    highlights: [
      '`update --plan` değişecek dosyaları ve onay gerektiren kancaları gösterir.',
      '`context --strip-fillers` Türkçe soru kalıplarını çıkarır.',
      '`BEYIN_V3_RECEIPT_REMINDER=context` ve `rules-order=latest`.',
    ],
    url: REL('3.16.0'),
    tags: ['kurulum', 'arama'],
  },
  {
    version: '3.15.0',
    date: '23 Kasım 2026',
    kind: 'stable',
    title: 'Eşleşme çevresi seçimi ve checkpoint',
    highlights: [
      'Uzun notta bütçe dolunca eşleşmenin çevresi seçilir. `selftest --mode context` ile ölçülür.',
      '`checkpoint` kart, Threads, öğrenim adayı ve receipt’i tek istekte yazar (`--dry-run`).',
      '`devices --detect/--plan` tek bilgisayar + telefon düzeni.',
    ],
    url: REL('3.15.0'),
    tags: ['arama', 'oturum'],
  },
  {
    version: '3.14.1',
    date: '21 Kasım 2026',
    kind: 'stable',
    title: 'Video motoru paketi',
    highlights: ['İsteğe bağlı, boş başlayan HyperFrames video skill’i. Kurucu getirmez, `skill-import` ile alınır.'],
    url: REL('3.14.1'),
    tags: ['paket'],
  },
  {
    version: '3.14.0',
    date: '21 Kasım 2026',
    kind: 'stable',
    title: 'Gözden geçir ve selftest',
    highlights: ['Web görünümünde Gözden geçir bölümü.', '`beyin.py selftest` ile kendi sorularınla arama ölçümü.'],
    url: REL('3.14.0'),
    tags: ['bakim', 'arama'],
  },
  {
    version: '3.13.0',
    date: '12 Kasım 2026',
    kind: 'stable',
    title: 'Çalışma alanları, Pi, Yakala devri',
    highlights: ['Yakala kartı Claude Code veya Codex ajanına devredilebilir.', 'Pi istemcisi. Global köprü yeniden kurulum notları.'],
    url: REL('3.13.0'),
    tags: ['yakala', 'istemci', 'kopru'],
  },
  {
    version: '3.11.0',
    date: '17 Ekim 2026',
    kind: 'stable',
    title: '60 PR: Kiro, tekrar önleyen bağlam modu',
    highlights: ['Kiro desteği.', 'Aynı oturumda aynı notu yeniden göndermeyen isteğe bağlı mod.'],
    url: REL('3.11.0'),
    tags: ['istemci', 'arama'],
  },
  {
    version: 'V4 RFC (#368)',
    date: '16 Ekim 2026',
    kind: 'rfc-closed',
    title: 'V4 vizyonu: araştırma önerisi, sürüm değil',
    highlights: [
      'RFC kendi metninde “V4 ifadesi resmî sürüm veya yeniden yazım kararı değildir” der.',
      '#368 ve koordinasyon başlığı #406 “not planned” olarak kapatıldı.',
      'Bazı fikirler (aday defteri, güvenli yazma) V3 içinde küçük PR’larla geldi.',
      'Videoda “dördüncü sürüm” denmesi bir pazarlama adı. Kurulan paket V3.x’tir.',
    ],
    url: 'https://github.com/avenoxai/avenoxbeyin/issues/368',
    tags: ['bakim'],
  },
  {
    version: '3.9.0',
    date: '9 Ekim 2026',
    kind: 'stable',
    title: 'Yakala aracı',
    highlights: ['Tek tuşla kaynak yakalama. Kurmazsan hiçbir davranış değişmez.'],
    url: REL('3.9.0'),
    tags: ['yakala'],
  },
  {
    version: '3.7.0',
    date: '2 Ekim 2026',
    kind: 'stable',
    title: 'Açılış bağlamı istemciye gerçekten ulaşsın',
    highlights: ['Claude Code 10.000 karakteri, Codex 10.000 baytı geçen hook bağlamını kırpar. Bütçe buna göre ayarlandı.'],
    url: REL('3.7.0'),
    tags: ['oturum', 'istemci'],
  },
  {
    version: '3.5.0',
    date: '27 Eylül 2026',
    kind: 'stable',
    title: 'Çoklu oturum ve çoklu makine',
    highlights: ['Her oturum Last-Session.md’de kendi devir kartını tutar.', 'İki makinede kullanım rehberi.'],
    url: REL('3.5.0'),
    tags: ['oturum'],
  },
  {
    version: '3.2.0',
    date: '21 Eylül 2026',
    kind: 'stable',
    title: 'İsteğe bağlı global köprü',
    highlights: ['Vault dışındaki seçili projeler için opsiyonel köprü.', '`jev-memory` değerlendirmesi.'],
    url: REL('3.2.0'),
    tags: ['kopru'],
  },
  {
    version: '3.0.1',
    date: '16 Eylül 2026',
    kind: 'stable',
    title: 'Tek mesajla, ajanın kurduğu yerel sistem',
    highlights: ['V3 ajan tarafından kurulabilen yerel sistem olarak yayımlandı.'],
    url: REL('3.0.1'),
    tags: ['kurulum'],
  },
];
