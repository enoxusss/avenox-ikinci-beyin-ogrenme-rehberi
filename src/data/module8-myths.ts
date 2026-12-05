import { Module } from '../types/academy';

export const module8Myths: Module = {
  id: 'module-8',
  number: 8,
  shortTitle: "Mitler & Gerçekler",
  title: "İkinci beyin hakkındaki yaygın iddialar",
  category: "Değerlendirme",
  description: "Sık duyulan iddiaları bir dosya, izin veya ölçümle sınama.",
  iconName: 'Lightbulb',
  lessons: [
    {
      id: 'm8-l1',
      title: "Sekiz yaygın iddia ve doğrulama yolu",
      subtitle: "Teknik iddiayı kendi kurulumunda gözlenebilir bir sonuca çevir.",
      estimatedMinutes: 10,
      difficulty: "Orta",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Kurulumun çalıştığını dosya ve yeni oturum testiyle göster.",
        "Performans ve doğruluk iddialarını bir örnek sorgu üzerinden ölç.",
      ],
      blocks: [
        {
          type: "myth-card",
          myth: {
            claim: "Obsidian olmadan kasa açılmaz.",
            verdict: "Yanlış",
            reality: "Mevcut Markdown dosyalarını bir metin editörüyle açabilirsin.",
            technicalReason: "Aynı .md dosyasını iki editörde açıp başlığını karşılaştır.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Jev her kurulumda zorunludur.",
            verdict: "Yanlış",
            reality: "V3, Jev danışmanını varsayılan olarak kapalı sunar.",
            technicalReason: "Önce yerel aramayla aynı örnek sorguyu çalıştır.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Yeni bir klasör açmak hafızayı kurar.",
            verdict: "Yanlış",
            reality: "Klasör çalışma alanını belirler. Kayıt ve arama için not ile bağlantı gerekir.",
            technicalReason: "Dosyayı doğrula ve yeni oturumda kaynak yolunu iste.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Bir kez kaydedilen her şey doğru hatırlanır.",
            verdict: "Yanlış",
            reality: "Arama ve model seçimi soru, dosya ve izinlere göre değişir.",
            technicalReason: "Eş anlamlı iki sorguda aynı geçerli kaynağın bulunup bulunmadığını ölç.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Yerel kasa bütün görüşmeyi çevrimdışı yapar.",
            verdict: "Yanlış",
            reality: "Seçilen bağlam model istemcisine iletilebilir.",
            technicalReason: "İstemcinin kullandığı modeli ve dış çağrı ayarlarını incele.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Ek bağlam her zaman daha iyi sonuç verir.",
            verdict: "Bağlama Bağlı",
            reality: "İlgili ve güncel bir kaynak işin kalitesini artırabilir. Eski veya ilgisiz kayıtlar sonucu zorlaştırabilir.",
            technicalReason: "Bir kısa, bir geniş kaynak kümesiyle sonucu kıyasla.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "CLI kancası çalışınca masaüstü kancası da doğrulanır.",
            verdict: "Yanlış",
            reality: "Yüzeyler farklı çalışabilir. Her istemciyi ayrı test et.",
            technicalReason: "Masaüstünde açık skill çağrısı ve otomatik teslim için ayrı yeni oturum aç.",
          },
        },
        {
          type: "myth-card",
          myth: {
            claim: "Senkronizasyon bir yedekle aynıdır.",
            verdict: "Yanlış",
            reality: "Eşitlenen silme ve hatalar diğer cihaza yayılabilir.",
            technicalReason: "Ayrı bir kopyadan geri yükleme provası yap.",
          },
        },
        {
          type: "callout",
          title: "Son uygulama",
          body: "Bir örnek kararı yaz ve yeni oturumda kaynağıyla getir. Aynı kararı değiştir, eşitle ve güncel cevabı kontrol et. Bu küçük döngü yazma, arama ve revizyon adımlarını sınar.",
          variant: "success",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q8-1',
      question: "Bir iddianın kendi kurulumunda geçerli olduğunu nasıl gösterirsin?",
      options: [
        "Aynı başlığı başka bir videoda görerek",
        "Beklenen sonucu önceden belirleyip dosya ve yeni oturum çıktısını karşılaştırarak",
        "Bir uygulama ekleyerek",
      ],
      correctIndex: 1,
      explanation: "Gözlenebilir çıktı ve tekrar edilebilir koşullar gerçek davranışı gösterir.",
    },
  ],
};
