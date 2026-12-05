/** Öğrenme yolları: aynı dersleri farklı hedeflere göre sıralar. Ders kimlikleri MODULES içinde olmalıdır. */

export interface LearningPath {
  id: 'baslangic' | 'orta' | 'ileri' | 'sorun';
  title: string;
  level: string;
  goal: string;
  outcome: string;
  lessonIds: string[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'baslangic',
    title: 'İlk beyni kur ve kullan',
    level: 'Başlangıç',
    goal: 'Kavramları öğren, doğru paketi indir, kasayı kur ve ilk iki testi yap.',
    outcome: 'Çalışan bir kasa, geçmiş bir manuel test ve otomatik hook testi.',
    lessonIds: ['m1-l1', 'm1-l2', 'm1-l3', 'm2-l1', 'm16-l1', 'm5-l1', 'm5-l2', 'm5-l3', 'm5-l4', 'm16-l5'],
  },
  {
    id: 'orta',
    title: 'Günlük çalışma düzeni',
    level: 'Orta',
    goal: 'Projelerini tek beyne bağla, eski hafızanı taşı, kuralları biriktir.',
    outcome: 'Kapı ile bağlı projeler, veri-çek ile taşınmış bilgiler, kalıcı kurallar.',
    lessonIds: ['m3-l1', 'm3-l2', 'm6-l1', 'm16-l2', 'm9-l1', 'm9-l2', 'm9-l4', 'm10-l1', 'm10-l2', 'm13-l1', 'm11-l1', 'm11-l2'],
  },
  {
    id: 'ileri',
    title: 'Güvenlik, bütçe ve bakım',
    level: 'İleri',
    goal: 'Neyin modele gittiğini kontrol et, hook komutlarını oku, güncelle ve gerekirse geri dön.',
    outcome: 'Bilinçli token profili, okunmuş hook onayları, denenmiş yedek ve geri dönüş planı.',
    lessonIds: ['m15-l1', 'm15-l2', 'm15-l3', 'm12-l1', 'm9-l3', 'm13-l2', 'm14-l1', 'm16-l4', 'm7-l1', 'm7-l2', 'm11-l3', 'm11-l4'],
  },
  {
    id: 'sorun',
    title: 'Bir şey çalışmıyor',
    level: 'Hızlı yardım',
    goal: 'Hata çıktısını oku, nedeni bul, güvenlik ayarlarını kapatmadan düzelt.',
    outcome: 'Sorunun kaynağı ve güvenli çözüm.',
    lessonIds: ['m16-l3', 'm16-l5', 'm16-l2', 'm15-l2', 'm16-l4', 'm8-l1'],
  },
];
