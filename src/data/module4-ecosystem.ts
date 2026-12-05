import { Module } from '../types/academy';

export const module4Ecosystem: Module = {
  id: 'module-4',
  number: 4,
  shortTitle: "Obsidian, Jev & Alternatifler",
  title: "Obsidian ve Jev’i ne zaman kullanırsın?",
  category: "Araçlar",
  description: "Görsel not düzenleme ve isteğe bağlı harici değerlendirme.",
  iconName: 'Network',
  lessons: [
    {
      id: 'm4-l1',
      title: "Obsidian ve doğrudan dosya kullanımı",
      subtitle: "Elindeki Markdown kasasını bir editörde veya Obsidian’da aç.",
      estimatedMinutes: 8,
      difficulty: "Başlangıç",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Obsidian mevcut düz metin kasasına görsel bir okuma ve düzenleme yüzü ekler.",
        "Temel uygulama kişisel ve iş kullanımı için ücretsizdir. Sync ve Publish ayrı hizmetlerdir.",
      ],
      blocks: [
        { type: "heading", text: "Elindeki notları aç" },
        {
          type: "paragraph",
          text: "Önce `Beynim` klasörünü bir metin editöründe aç. Dosyayı düzenleyip kaydet ve aynı dosyayı ajana okut. Obsidian kullanırsan kasayı mevcut klasörden açma seçeneğiyle aynı Markdown dosyalarına ulaşırsın.",
        },
        {
          type: "table",
          headers: [
            "İhtiyaç",
            "Seçenek",
            "Kontrol",
          ],
          rows: [
            ["Hızlı düzenleme", "Metin editörü", "Aynı .md dosyasına kaydediyor musun?"],
            ["Notlar arasında bağlantı", "Obsidian", "Bağlantı türü başka editörde de okunabilir mi?"],
            ["Notları tarayıcıdan görüntüleme", "V3 yerel web arayüzü", "`web ac --read-only` ile yalnız görüntüleme."],
            ["Cihazlar arasında eşitleme", "Obsidian Sync veya seçtiğin dosya düzeni", "Yedekten geri dönüşü de dene."],
          ],
        },
        { type: "heading", text: "Lisans ve ücret" },
        {
          type: "paragraph",
          text: "Obsidian fiyat sayfasına göre uygulama ticari kullanım dahil ücretsizdir. Commercial lisans isteğe bağlı destek alımıdır. Sync cihazlar arası eşitleme, Publish internette yayınlama hizmetidir. Bu hizmetlerin güncel fiyatını Kaynaklar sayfasından kontrol edebilirsin.",
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Mevcut kasayı açıp bir örnek notun başlığını değiştir. Hem editörde hem dosya sisteminde aynı dosyayı gördüğünü doğrula.",
          variant: "tip",
        },
      ],
    },
    {
      id: 'm4-l2',
      title: "Jev ve yapılandırılmış değerlendirme",
      subtitle: "Bir not adayını puanlama gibi dar bir görevi ölçerek değerlendir.",
      estimatedMinutes: 8,
      difficulty: "Orta",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Jev, TypeSafe AI’ın yapılandırılmış değerlendirme API’sidir.",
        "AvenoxBeyin Jev danışmanını isteğe bağlı ve varsayılan kapalı sunar.",
      ],
      blocks: [
        { type: "heading", text: "Bir değerlendirme örneği" },
        {
          type: "paragraph",
          text: "Diyelim yerel arama üç not buldu. Harici danışmana «Bu aday paket yönetimi kararına mı ait?» gibi dar bir soru sorulabilir. TypeSafe API’si seçenek, puan ve benzeri tipli yanıtlar döndürür. Geçerli yanıt biçimi, puanın veya seçimin her zaman doğru çıkacağı anlamına gelmez.",
        },
        { type: "heading", text: "Ne zaman denemeli?" },
        {
          type: "paragraph",
          text: "Önce aynı birkaç sorguyu yerel aramayla dene ve doğru kaynağı bulma oranını yaz. Aday var ama yanlış sıradaysa V3 Jev rehberini incele. Gölge kipinde Jev çağrısı yapılır ve karşılaştırma sayaçları üretilir. Kullanıcıya sunulan yerel sonuç aynı kalır. İlk denemede sentetik not kullan.",
        },
        { type: "heading", text: "Maliyet ve veri" },
        {
          type: "paragraph",
          text: "TypeSafe yardım sayfasında 3 Kasım 2026 itibarıyla milyon girdi tokenı için 0,042 ABD doları ve ücretsiz çıktı tokenı belirtilir. Bu tutar Jev API çağrısı içindir. Ajanının kendi model kullanımı ayrı ücretlendirilir.",
        },
        { type: "widget", widgetId: "tool-decision-helper" },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Jev açık ve kapalı iken aynı sentetik sorguda seçilen kaynağı, ek gecikmeyi ve dışarı çıkan veriyi kıyasla. Bir değişiklik görmüyorsan önce hangi fazda çağrı yaptığını V3 Jev rehberinden kontrol et.",
          variant: "tip",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q4-1',
      question: "Mevcut Markdown klasörünü Obsidian’da açınca kopyalamak gerekir mi?",
      options: [
        "Evet, SQLite dosyasına aktarılır.",
        "Hayır, mevcut klasörü kasa olarak açabilirsin.",
        "Evet, önceden Publish gerekir.",
      ],
      correctIndex: 1,
      explanation: "Obsidian mevcut Markdown dosyalarını açıp düzenler.",
    },
    {
      id: 'q4-2',
      question: "Jev’i değerlendirmek için hangi ölçüm uygun?",
      options: [
        "Aynı sorgularda kaynak seçimi ve dış istekleri karşılaştırmak",
        "Kasanın klasör rengini değiştirmek",
        "Sadece fiyat tablosunu okumak",
      ],
      correctIndex: 0,
      explanation: "Kalite, gecikme ve veri paylaşımı birlikte ölçülür.",
    },
  ],
};
