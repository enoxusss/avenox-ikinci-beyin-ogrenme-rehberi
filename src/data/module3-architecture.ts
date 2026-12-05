import { Module } from '../types/academy';

export const module3Architecture: Module = {
  id: 'module-3',
  number: 3,
  shortTitle: "Mimari & Hafıza",
  title: "V3’te depolama, arama ve kayıt",
  category: "Teknik Mimari",
  description: "Markdown, SQLite, yerel arama ve bir çalışmanın kayıt yaşam döngüsü.",
  iconName: 'Layers',
  lessons: [
    {
      id: 'm3-l1',
      title: "Markdown kaynak, SQLite arama katmanı",
      subtitle: "Bir notun yazıldığı yer ile bulunmasını sağlayan yapıyı ayır.",
      estimatedMinutes: 10,
      difficulty: "Orta",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Notun içeriğini Markdown dosyasından doğrula.",
        "İndeks daha hızlı arama ve yerel çalışma durumu için tutulur.",
      ],
      blocks: [
        { type: "heading", text: "Neden iki katman?" },
        {
          type: "paragraph",
          text: "Not editörü Markdown dosyasını doğrudan açar. V3, arama ve iş akışı için yerel SQLite durumundan yararlanır. Bir notu elle değiştirdiğinde dosya yeni bilgiyi taşır. Kurulu sürümün eşitleme işlemi değişikliği çalışma durumuna yansıtır.",
        },
        {
          type: "table",
          headers: [
            "Katman",
            "Örnek",
            "Uygulama",
          ],
          rows: [
            ["Kaynak", "Bir karar notunda «pnpm»", "Notu dosyada açıp doğrula."],
            ["İndeks", "Notun metni arama için işlenir", "Senkronizasyon ve sağlık denetimini ayır."],
            ["Seçilen bağlam", "İlgili notun kısa bir bölümü", "Kaynak yolunu iste ve cevabı karşılaştır."],
          ],
        },
        { type: "widget", widgetId: "architecture-diagram" },
        { type: "widget", widgetId: "folder-explorer" },
        {
          type: "deep-dive",
          title: "Kelime araması ve anlam araması",
          paragraphs: [
            "SQLite FTS5’in BM25 işlevi, sözcük eşleşmelerinin belge içindeki dağılımına göre sıralama yapar. «pnpm kilit dosyası» sorgusu aynı ifadelerin geçtiği notları yakalayabilir.",
            "Embedding, metni sayısal bir temsil ile karşılaştırır. «Paket sürümlerini sabitleme» gibi farklı kelimelerle yazılmış bir sorgu semantik olarak yakın çıkabilir. İki yöntemde de sonucu kaynakla kontrol et.",
          ],
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Bir test notunda benzersiz bir kelime kullan. `beyin.py sync` ile indeksi tazele ve ajandan bu kelimeyi içeren kaynağı bulmasını iste. Eşleşme yoksa önce doğru kasayı ve notun yazıldığı dosyayı kontrol et.",
          variant: "tip",
        },
      ],
    },
    {
      id: 'm3-l2',
      title: "Bir kararın kayıt yaşam döngüsü",
      subtitle: "Karar notu, iş sonucu ve devir kaydını doğru yerde kullan.",
      estimatedMinutes: 11,
      difficulty: "Uygulamalı",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Kalıcı karar, iş kaydı ve sonraki adım farklı sorulara cevap verir.",
        "Doctor, eşitleme ve gerçek istemci testi ayrı kontrollerdir.",
      ],
      blocks: [
        { type: "heading", text: "Aynı işin üç çıktısı" },
        {
          type: "table",
          headers: [
            "Kayıt",
            "Cevapladığı soru",
            "Örnek",
          ],
          rows: [
            ["Karar notu", "Ne seçtik ve neden?", "pnpm, çünkü kilit dosyası depoda."],
            ["Receipt", "Bu oturumda hangi iş yapıldı ve sonucu ne?", "Kurulum komutu README’de güncellendi. Dosya yolu eklendi."],
            ["Handoff", "Sıradaki oturum nereden devam etmeli?", "Windows kurulum örneğini temiz ortamda çalıştır."],
          ],
        },
        { type: "heading", text: "Kaydet, doğrula ve güncelle" },
        {
          type: "list",
          ordered: true,
          items: [
            { text: "Kararı kısa yaz ve kaynak yolunu ekle." },
            { text: "Notun dosyada bulunduğunu doğrula. Başka bir sohbet açıp ajandan kaynağı göstermesini iste." },
            { text: "Karar değiştiyse yeni durumu yaz, eski notun yerini belirginleştir ve eşitlemeyi çalıştır." },
          ],
        },
        {
          type: "code",
          code: {
            language: "powershell",
            filename: "Kasa klasöründe PowerShell",
            code: "py -3 beyin.py doctor\npy -3 beyin.py sync\npy -3 beyin.py update --check",
            explanation: "macOS’ta aynı komutların başında python3 kullan. Doctor kurulumu denetler, sync kaynak değişikliklerini okur, update --check sürümü kontrol eder.",
          },
        },
        { type: "heading", text: "Düzeltme, silme ve geri alma" },
        {
          type: "paragraph",
          text: "Hata bulduğunda orijinal notu düzelt ve senkronizasyon sonrası tekrar sorgula. Hassas bilgi yazıldıysa mevcut dosyayla birlikte Git geçmişi, yedekler ve paylaşılmış kopyaları değerlendir. Açığa çıkan erişim anahtarını değiştir.",
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Örnek kararı değiştir ve yeni oturumda eski kararın yerine güncel olanı kaynağıyla getir. Ajan eski metni görüyorsa önce hangi dosyayı kullandığını kontrol et.",
          variant: "tip",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q3-1',
      question: "Not ile arama sonucu çelişirse önce neye bakılır?",
      options: [
        "Kaynak Markdown dosyasına",
        "Obsidian temasına",
        "Uygulama simgesine",
      ],
      correctIndex: 0,
      explanation: "Dosyadaki içeriği doğrula ve arama durumunu tazele.",
    },
    {
      id: 'q3-2',
      question: "Handoff hangi soruyu cevaplar?",
      options: [
        "API fiyatı nedir?",
        "Bir sonraki oturum nereden devam etmeli?",
        "Hangi yazı tipi kullanılmalı?",
      ],
      correctIndex: 1,
      explanation: "Devir kaydı mevcut durumu ve sıradaki adımı taşır.",
    },
  ],
};
