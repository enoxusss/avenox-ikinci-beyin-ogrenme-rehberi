import { Module } from '../types/academy';

export const module7Operations: Module = {
  id: 'module-7',
  number: 7,
  shortTitle: "Gizlilik, Bakım & Maliyet",
  title: "Bağlam maliyeti, yedekleme ve sorun giderme",
  category: "İşletim ve Bakım",
  description: "Küçük bağlam seçimi, veri güvenliği, yedekten dönme ve bakım.",
  iconName: 'Shield',
  lessons: [
    {
      id: 'm7-l1',
      title: "Token, bağlam ve kullanım maliyeti",
      subtitle: "Bir isteğin taşıdığı metni ölç ve ilgili kaynaklarla sınırla.",
      estimatedMinutes: 8,
      difficulty: "Orta",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Token sayısı kullanılan model ve metne göre değişir.",
        "Yerel arama ile model sağlayıcısına giden içerik ayrı işlemlerdir.",
      ],
      blocks: [
        { type: "heading", text: "Ne zaman maliyet oluşur?" },
        {
          type: "paragraph",
          text: "Notu diskte saklamak ile bir model isteğine eklemek ayrı işlemlerdir. Doğrudan yerel arama modeli çağırmaz. İstemcinin isteğe eklediği politika, sohbet, not, komut çıktısı ve yanıt model kullanımını etkiler. Plan ve fiyatlandırma için ilgili sağlayıcının güncel belgesi geçerlidir.",
        },
        { type: "heading", text: "Aynı soruya iki yaklaşım" },
        {
          type: "paragraph",
          text: "«Projede paket yöneticisi neydi?» sorusu için bütün kasayı göndermek yerine iki aday notu getirip kaynaklarını karşılaştır. Sonuç belirsizse ikinci aramada proje adı, karar tarihi veya `pnpm-lock.yaml` gibi bir terim ekle.",
        },
        {
          type: "table",
          headers: [
            "İlk sorgu",
            "İkinci sorgu",
            "Kontrol",
          ],
          rows: [
            ["Ne seçmiştik?", "Örnek web projesi paket yöneticisi", "Sorudan hangi projenin anlaşılabildiğine bak."],
            ["Bütün notları özetle.", "Paket yöneticisi kararının son geçerli notunu bul.", "Son geçerli kaynağı ve tarihini iste."],
          ],
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "İstemcin kullanım sayacı sunuyorsa iki sorgunun girdi tüketimini karşılaştır. İkisi de aynı doğrulanabilir sonucu veriyorsa kısa bağlam yeterli olabilir.",
          variant: "tip",
        },
      ],
    },
    {
      id: 'm7-l2',
      title: "Gizlilik, yedekleme ve bakım",
      subtitle: "Neyin kasada kalacağını, neyin taşınacağını ve hata görünce nereden başlayacağını belirle.",
      estimatedMinutes: 13,
      difficulty: "Uygulamalı",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Yerel saklama, seçilen bağlamı model sağlayıcısından otomatik olarak saklamaz.",
        "İlk yedekleme denemesini geri yükleme testiyle tamamla.",
      ],
      blocks: [
        { type: "heading", text: "Gizlilik adımları" },
        {
          type: "list",
          ordered: true,
          items: [
            { text: "Şifre, API anahtarı, erişim tokenı ve gereksiz kişisel veriyi kasadan çıkar. Test için sahte veri kullan." },
            { text: "Özel görünürlük işaretlerini işletim sistemi erişim izniyle birlikte düşün. V3 filtreleri ile ajanın izinli dosya okuması ayrı katmanlardır." },
            { text: "Dış servise giden bağlamı istemci ve varsa Jev ayarları üzerinden gözden geçir. Bir sır açığa çıktıysa önce anahtarı iptal et veya değiştir, ardından kopyaları değerlendir." },
          ],
        },
        { type: "heading", text: "Yedeği geri yükleyerek dene" },
        {
          type: "paragraph",
          text: "Kullanıcı Markdown dosyalarını ve özelleştirdiğin yapılandırmayı ayrı konuma yedekle. Git kullanıyorsan özel bir deponun şifreleme yerine geçmediğini ve sırların geçmişte kalabileceğini hesaba kat. Bir kopyada V3’ü kur, `doctor` çalıştır ve sentetik notu yeni oturumda bul. SQLite çalışma verisinin kapsamı ve taşınması için V3 çoklu cihaz rehberini izle.",
        },
        {
          type: "table",
          headers: [
            "Belirti",
            "İlk kontrol",
          ],
          rows: [
            ["Yanlış karar geliyor", "Dönen kaynak dosyasını aç. Eski kopya veya yanlış proje bağlamı varsa ayır."],
            ["Not aramada çıkmıyor", "Kasayı, dosyayı, görünürlüğü ve sync çıktısını denetle."],
            ["Permission denied", "Etkin izinleri ve dosya yolunu kontrol et. İlk testi doğrudan kasa içinde yap."],
            ["Güncelleme çatışması", "Yedeği ve yönetilen dosya farkını incele. Sürümün geri alma rehberini kullan."],
          ],
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Yedekten kurulan kopyada bilinen bir notu kaynağıyla getir. Hangi ayarların ve verilerin yeniden kurulması gerektiğini kaydet.",
          variant: "tip",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q7-1',
      question: "Yerel not bir model isteğine eklendiğinde ne olur?",
      options: [
        "İstemcinin model sağlayıcısı koşulları uygulanır.",
        "Not otomatik olarak şifreli kalır.",
        "İndeks buluta zorunlu taşınır.",
      ],
      correctIndex: 0,
      explanation: "Notun diskte tutulması model çağrısının veri akışından ayrıdır.",
    },
    {
      id: 'q7-2',
      question: "Yedeğin kullanılabildiğini nasıl doğrularsın?",
      options: [
        "Dosyanın adını değiştirerek",
        "Kopyaya geri yükleyip sentetik notu yeni oturumda sorgulayarak",
        "Yedek boyutuna bakarak",
      ],
      correctIndex: 1,
      explanation: "Geri yükleme testi kurtarma adımlarını ve gerçek dosya erişimini kontrol eder.",
    },
  ],
};
