import { Module } from '../types/academy';

/** Model gücü ve bağlam kalitesi. Video bölümleri 00:00, 05:17, 08:20, 14:45; ölçüm yaklaşımı RUNTIME.md (selftest). */
export const module12ModelContext: Module = {
  id: 'module-12',
  number: 12,
  shortTitle: 'Model Gücü vs Bağlam',
  title: 'Güçlü model mi, iyi bağlam mı?',
  category: 'Yapay Zeka',
  description:
    'Aynı modele farklı bağlam vermek ile farklı modele aynı bağlamı vermek arasındaki farkı nitel olarak karşılaştırmak. Bir benchmark değil.',
  iconName: 'Scale',
  lessons: [
    {
      id: 'm12-l1',
      sourceIds: ['video-237', 'avenox-runtime'],
      title: 'Aynı soru, iki Claude',
      subtitle: 'Videonun açılış deneyini senaryolarla yeniden kur. Hangi görevde bağlam, hangisinde model belirleyicidir?',
      estimatedMinutes: 12,
      difficulty: 'Orta',
      verificationSummary: 'opinion',
      keyTakeaways: [
        'Kişisel sorularda (tercihin, kararın, projen) bağlam olmadan en güçlü model bile tahmin yürütür.',
        'Genel bilgi ve akıl yürütme görevlerinde model gücü daha belirleyicidir.',
        'Kötü bağlam (eski, çelişkili, gereksiz uzun) güçlü modeli de yanıltır.',
        'Karşılaştırmayı kendi kasanda `selftest` ve kendi sorularınla ölç; genel bir yüzde yoktur.',
      ],
      blocks: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'Bu bir benchmark değil',
          body: 'Aşağıdaki karşılaştırma nitel bir öğretim modelidir. Hiçbir model adı, puan veya yüzde içermez. Videodaki demolar tek bir kişinin kasasında yapılmıştır ve genellenemez.',
          verification: 'opinion',
        },
        {
          type: 'paragraph',
          text: 'Video, aynı soruyu biri Beyin’e bağlı, öbürü bağsız iki Claude oturumuna sorarak açılır (00:00). 05:17’de aynı prompt ile iki kapak, 08:20’de sesten reels üretimi gösterilir ve soru sorulur: farkı model mi yaptı, beyin mi? Cevap göreve göre değişir.',
        },
        { type: 'widget', widgetId: 'context-compare' },
        { type: 'heading', text: 'İyi bağlamın dört özelliği' },
        {
          type: 'table',
          headers: ['Özellik', 'Beyin’deki karşılığı', 'Bozulduğunda'],
          rows: [
            ['İlgili', 'Mesaja göre arama, `unmatched_terms` ile eşleşmeyen kelimeler', 'Konusu benzeyen ama cevabı içermeyen not'],
            ['Güncel', '`superseded` notların elenmesi, `beyin-kontrol`', 'Eski karar yeniymiş gibi gelir'],
            ['Kaynaklı', 'Her parça not yoluyla gelir', 'Ajan nereden bildiğini söyleyemez'],
            ['Kısa', 'Profil bütçesi, istemci sınırı, kural payı', 'Önemli parça kırpılır, token boşa gider'],
          ],
        },
        {
          type: 'deep-dive',
          title: 'Kendi kasanda nasıl ölçersin?',
          paragraphs: [
            '3.14.0 ile gelen `beyin.py selftest` kendi sorularınla arama ölçümü yapar. 3.15.0’dan beri `selftest --mode context` uzun notlarda eşleşme çevresi seçimini de ölçer.',
            'Yöntem: cevabını bildiğin 10 kişisel soru yaz (ör. “faturam projesinde para birimi neydi?”). Önce bağlamsız bir oturumda, sonra kasada sor. Cevabın doğruluğunu ve kaynak gösterip göstermediğini not et. Aynı deneyi daha küçük bir modelle tekrarla.',
            'İsteğe bağlı `BEYIN_V3_ABSTAIN_COVERAGE=0.6` gibi bir eşik, soruyu yeterince karşılamayan eşleşmeler yerine “ilgili güvenilir kayıt yok” notu verir. Varsayılan kapalıdır; bazı doğru sonuçları da düşürebilir.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Videodaki soru: hangi model?',
          body: '14:45 bölümünde token, paket ve model soruları cevaplanır. Pratik kural: önce bağlamı düzelt (eski notu kapat, kuralı netleştir), sonra modeli değiştir. Bağlam sorunu model büyütülerek çözülmez.',
          verification: 'opinion',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q12-1',
      question: '“Geçen ay hangi veritabanını seçmiştik?” sorusunda belirleyici olan nedir?',
      options: ['Modelin büyüklüğü', 'Kararın kasada güncel ve kaynaklı olarak bulunması', 'Sıcaklık ayarı'],
      correctIndex: 1,
      explanation: 'Kişisel bir kararı model bilemez; bağlam olmadan tahmin eder.',
    },
    {
      id: 'q12-2',
      question: 'Bu modüldeki karşılaştırma için doğru ifade hangisi?',
      options: ['Modelleri puanlayan bir benchmark', 'Nitel bir öğretim modeli; ölçüm kendi kasanda yapılmalı', 'Resmî Avenox ölçümü'],
      correctIndex: 1,
      explanation: 'Genel bir yüzde yoktur; `selftest` ile kendi sorularınla ölç.',
    },
  ],
};
