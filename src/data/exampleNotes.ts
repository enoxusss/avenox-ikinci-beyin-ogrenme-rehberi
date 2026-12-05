import type { NoteDraft } from '../types/academy';

export const EXAMPLE_NOTES: readonly (NoteDraft & { id: string })[] = [
  {
    id: 'source-of-truth',
    moduleId: 'module-3',
    title: 'Markdown ve indeksin görevleri',
    tags: ['mimari', 'yedekleme'],
    content: 'Kararlar ve bilgilerin aslı Markdown dosyalarında durur. SQLite bu dosyalardan oluşturulan arama indeksidir.\n\nKontrol: Kurtarma planında önce Markdown dosyalarını geri getir, ardından indeksi yeniden oluştur ve bilinen bir ifadeyi ara.',
  },
  {
    id: 'capture-decision',
    moduleId: 'module-1',
    title: 'Bir kararı yeniden kullanılabilir biçimde yaz',
    tags: ['not alma', 'karar'],
    content: 'Karar: [Ne seçtik?]\nGerekçe: [Bizi bu karara götüren ölçüt neydi?]\nKanıt: [Dosya, test, kaynak, tarih]\nYeniden değerlendir: [Hangi koşul değişirse karar gözden geçirilmeli?]',
  },
  {
    id: 'index-check',
    moduleId: 'module-3',
    title: 'Arama sonucunu doğrula',
    tags: ['arama', 'bakım'],
    content: 'Bilinen ve ayırt edici bir ifadeyle ara. Sonuçtaki dosya yolunu aç ve bilginin güncel metinde bulunduğunu doğrula.\n\nSonuç yoksa önce doğru kasanın tarandığını ve dosyanın mevcut olduğunu kontrol et. İndeksi yeniden üretmeden önce belirtileri kaydet.',
  },
  {
    id: 'tool-picker',
    moduleId: 'module-4',
    title: 'Yeni araç eklemeden önce',
    tags: ['araçlar', 'karar'],
    content: 'İhtiyacım: [Görsel gezinme / daha isabetli arama / başka bir ihtiyaç]\nÖlçülebilir sorun: [Mevcut yöntem nerede aksıyor?]\nKarar: Önce mevcut akışı dene. Yeni aracın sağlayacağı faydayı, bakım yükünü ve erişeceği veriyi karşılaştır.',
  },
  {
    id: 'safe-access',
    moduleId: 'module-5',
    title: 'Ajan erişimini daralt',
    tags: ['güvenlik', 'kurulum'],
    content: 'Ajanın okuması ve yazması gereken klasörleri ayrı ayrı belirle. Yalnızca iş için gerekli erişimi ver.\n\nDoğrulama: İzinli örnek klasörde küçük bir deneme yap ve hangi dosyaların değiştiğini kontrol et. Anahtarları ve kişisel bilgileri örnek dosyalardan çıkar.',
  },
  {
    id: 'handoff',
    moduleId: 'module-6',
    title: 'Bir sonraki oturuma devir notu',
    tags: ['ajanlar', 'devir'],
    content: 'Amaç: [Tamamlanacak iş]\nSon doğrulanan durum: [Çalışan bölüm ve kanıt]\nDeğişen dosyalar: [Yollar]\nAçık konu: [Engel veya belirsizlik]\nSıradaki adım: [Tek somut eylem]',
  },
  {
    id: 'context-budget',
    moduleId: 'module-7',
    title: 'Dar bağlamla başla',
    tags: ['bağlam', 'arama'],
    content: 'Görevi bir cümleyle tanımla. Önce projeye özgü iki veya üç terimle ara. Yalnız ilgili notların kararlarını, tarihlerini ve dosya yollarını oturuma taşı.\n\nSonuç yetersizse aynı anda tüm kasayı eklemek yerine sorguya eksik bir terim ekle.',
  },
  {
    id: 'backup-drill',
    moduleId: 'module-7',
    title: 'Yedekten dönüşü dene',
    tags: ['yedekleme', 'güvenlik'],
    content: 'Bir yedeği ayrı bir klasöre aç. Önceden seçtiğin bir günlük notu ve bir kalıcı notu karşılaştır. Gizli dosya ve anahtarların yedeğe girmediğini kontrol et.\n\nGeri yükleme tarihi: [Tarih]\nDoğrulanan dosyalar: [Yollar]',
  },
];

