import { Module } from '../types/academy';
import { markdownLesson } from './lesson-markdown';

export const module1Foundations: Module = {
  id: 'module-1',
  number: 1,
  shortTitle: "Temeller",
  title: "İkinci beyin nedir?",
  category: "Temel Kavramlar",
  description: "Not toplama, düzenleme ve sonraki oturumda kaynağa dönme.",
  iconName: 'Brain',
  lessons: [
    {
      id: 'm1-l1',
      title: "İkinci beyin nasıl çalışır?",
      subtitle: "Bir kararı sakla ve yeni bir oturumda dosyadan geri çağır.",
      estimatedMinutes: 8,
      difficulty: "Başlangıç",
      verificationSummary: 'verified',
      keyTakeaways: [
        "İkinci beyin, sonradan kullanacağın bilgiyi düzenli ve erişilebilir tutan bir çalışma düzenidir.",
        "Yapay zekâ ajanı, kendisine açılan dosyaları arayarak bu düzene katılabilir.",
      ],
      blocks: [
        { type: "heading", text: "Bir kararı baştan açıklamamak" },
        {
          type: "paragraph",
          text: "Bir web projesinde takımın paket yöneticisi olarak pnpm seçtiğini düşün. Ertesi gün yeni bir sohbet açtığında aynı kararın gerekçesini aramak için bütün konuşmayı okumak yerine kısa bir karar notunu açabilirsin.",
        },
        {
          type: "code",
          code: {
            language: "markdown",
            filename: "kararlar/paket-yoneticisi.md",
            code: "# Paket yöneticisi kararı\nDurum: Geçerli\nKarar: pnpm kullanacağız.\nGerekçe: Projede pnpm-lock.yaml bulunuyor.\nKaynak: depo kökündeki pnpm-lock.yaml",
            explanation: "Bu bir eğitim örneği. Kendi notunda kararın tarihini ve ilgili proje adını da ekle.",
          },
        },
        { type: "heading", text: "Yakala, düzenle, damıt, kullan" },
        {
          type: "paragraph",
          text: "Tiago Forte’nin CODE yöntemi bilgiyi yakalama, düzenleme, damıtma ve üretimde kullanma adımlarına ayırır. PARA, bilginin nerede duracağına yardımcı olur. Süreli projeler, sürekli sorumluluk alanları, başvuru kaynakları ve arşivler ayrı düşünülür. AvenoxBeyin bu yöntemlerden bağımsız kurulabilen, dosya temelli bir ajan düzenidir.",
        },
        {
          type: "callout",
          title: "İlk başarı kontrolü",
          body: "Notu kaydet. Yeni bir sohbet açıp «Paket yöneticisi kararını ve gerekçesini hangi dosyada buldun?» diye sor. Dosya yolunu ve gerekçeyi karşılaştır. Ajan klasöre erişemiyorsa önce o klasörü çalışma alanı olarak aç.",
          variant: "tip",
        },
      ],
    },
    {
      id: 'm1-l2',
      title: "AvenoxBeyin’in parçaları",
      subtitle: "Not dosyası, arama katmanı, ajan ve isteğe bağlı araçlar.",
      estimatedMinutes: 7,
      difficulty: "Başlangıç",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Markdown dosyaları kasanın okunabilir kaynağıdır.",
        "Obsidian notları açmaya, Jev isteğe bağlı değerlendirmeye yarar.",
      ],
      blocks: [
        { type: "heading", text: "Hangi parça kimin için?" },
        {
          type: "paragraph",
          text: "Avenox’un sözünü ettiği «bağlamak gerekmiyor» fikri, temel kurulumda Obsidian, Jev veya ayrı bir üçüncü taraf hafıza hizmeti zorunluluğu olmamasını anlatır. Ajanın seçtiğin kasaya erişebilmesi ve kurulmuş motorun çalışması uygulamada yine sınanır.",
        },
        {
          type: "table",
          headers: [
            "Parça",
            "Ne yapar?",
            "Örnek",
          ],
          rows: [
            ["Kasa", "Notların durduğu klasör", "Beynim"],
            ["Motor", "Dosyaları bulur ve seçilen bağlamı hazırlar", "beyin.py"],
            ["Ajan", "İşi yapar ve izinli dosyalara erişir", "Codex, Claude Code, Antigravity"],
            ["Obsidian", "Notları insanın okuması ve bağlaması", "Var olan kasayı aç"],
            ["Jev", "İsteğe bağlı yapılandırılmış değerlendirme", "Bir not adayına uygunluk puanı"],
          ],
        },
        {
          type: "deep-dive",
          title: "Dosyaların taşınabilirliği",
          paragraphs: [
            "Yerel Markdown metinleri başka bir düzenleyiciyle açılabilir. Bağlantı eklentileri ve otomatik kancalar yeni bir istemcide yeniden kurulum gerektirebilir.",
            "Bir notu değiştirdiğinde sonraki adım kaynak dosyayı doğrulamak ve gerekiyorsa arama indeksini tazelemektir.",
          ],
        },
        {
          type: "callout",
          title: "Kendini sına",
          body: "Notu bir metin editöründe açıp başlığı bulabiliyorsan not katmanını gördün. Ajanın aynı başlığı yeni oturumda dosyadan getirmesi, erişim ve geri çağırma adımlarını da denetler.",
          variant: "tip",
        },
      ],
    },
    markdownLesson,
  ],
  quiz: [
    {
      id: 'q1-4',
      question: 'Markdown’da bir alt başlığı nasıl yazarsın?',
      options: ['## Başlık', '**Başlık**', '- Başlık'],
      correctIndex: 0,
      explanation: 'İki diyez ve bir boşluk ikinci düzey başlık oluşturur.',
    },
    {
      id: 'q1-1',
      question: "Sonraki oturumda gerekçesiyle hatırlanacak bilgi nasıl saklanır?",
      options: [
        "Karar, gerekçe ve kaynak bir not dosyasına yazılır.",
        "Yalnız mevcut sohbet açık bırakılır.",
        "Obsidian Sync satın alınır.",
      ],
      correctIndex: 0,
      explanation: "Kaynaklı bir dosya yeni oturumda yeniden okunabilir.",
    },
    {
      id: 'q1-2',
      question: "Obsidian’ın temel rolü nedir?",
      options: [
        "Modeli eğitmek",
        "Notları açıp düzenlemek",
        "Ajanın işletim sistemi izinlerini değiştirmek",
      ],
      correctIndex: 1,
      explanation: "Obsidian kasadaki Markdown dosyalarını açar.",
    },
    {
      id: 'q1-3',
      question: "PARA’da bitmiş proje hangi bölüme taşınabilir?",
      options: [
        "Sorumluluk alanları",
        "Projeler",
        "Arşiv",
      ],
      correctIndex: 2,
      explanation: "Arşiv, etkin kullanımda olmayan ama saklamak istediğin malzemeye ayrılır.",
    },
  ],
};
