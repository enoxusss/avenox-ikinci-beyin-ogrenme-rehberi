import { Module } from '../types/academy';

export const module6Agents: Module = {
  id: 'module-6',
  number: 6,
  shortTitle: "Ajanlar & Entegrasyon",
  title: "Codex, Claude Code ve Antigravity",
  category: "Ajan Entegrasyonu",
  description: "İstemci talimatları, kancalar, beceriler ve başka projeye erişim.",
  iconName: 'Bot',
  lessons: [
    {
      id: 'm6-l1',
      title: "Ajanların bağlanma biçimleri",
      subtitle: "Talimat dosyası, skill, hook ve izinleri tek iş üzerinde karşılaştır.",
      estimatedMinutes: 10,
      difficulty: "Orta",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Kural çalışma biçimini, skill adım adım işlemi tanımlar.",
        "Hook bir olayda tetiklenir. Yetki ayarları dosya erişimini belirler.",
      ],
      blocks: [
        { type: "heading", text: "Aynı vault, farklı istemci" },
        {
          type: "table",
          headers: [
            "İstemci",
            "İlgili ayar veya dosya",
            "İlk kontrol",
          ],
          rows: [
            ["Codex CLI", "AGENTS.md, .agents/skills ve hooks.json", "Güvenilen proje kancalarını /hooks ile incele."],
            ["Codex Desktop", "Ortak skill ve proje erişimi", "Varsayılan otomatik kanca teslimini varsaymadan açık skill çağrısı yap."],
            ["Claude Code", "CLAUDE.md, .claude/skills ve proje ayar kancaları", "Kasa klasöründe yeni oturum aç."],
            ["Antigravity", "Çalışma alanı kuralları, skill ve istemci yapılandırması", "Kasayı açıp güven ve komut izinlerini gözden geçir."],
          ],
        },
        {
          type: "paragraph",
          text: "Bir `SessionStart` kancası başlangıçta bağlam hazırlayabilir. `Stop` gibi olaylar bir tur sonunda iş sonucunu denetleyebilir. Kanca çalışsa bile doğru notun teslimi ayrı sınanır. Avenox kurucusu desteklenen istemciler için bağlantı dosyalarını sağlar. Ayrıntılar sürümün istemci belgesinde yer alır.",
        },
        { type: "heading", text: "MCP ne sağlar?" },
        {
          type: "paragraph",
          text: "MCP, uygulama ve araçları bir ajana standart biçimde sunan protokoldür. Temel V3 kurulumunda ajan yerel motorla çalışabilir. Erişim eklemek istiyorsan önce aracın gerçekten hangi veriye ve işleme ihtiyaç duyduğunu belirle.",
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Aynı sentetik notu hedef istemcide önce açıkça `beyin` becerisiyle bul. Otomatik bağlamı da ölçmek istiyorsan ayrı yeni oturumda araç okuması olmadan sadece teslim edilen bağlamdan cevap iste.",
          variant: "tip",
        },
      ],
    },
    {
      id: 'm6-l2',
      title: "Antigravity kurulumu ve ortak kasa",
      subtitle: "Kasayı Antigravity’de aç, veriyi dosyadan doğrula ve kapsamı kontrollü genişlet.",
      estimatedMinutes: 11,
      difficulty: "Uygulamalı",
      verificationSummary: 'verified',
      keyTakeaways: [
        "Antigravity’de kasayı çalışma alanı olarak açıp güven ve izin denetimini yap.",
        "Başka projede erişim için isteğe bağlı V3 köprüsü seçili proje kökleriyle kurulabilir.",
      ],
      blocks: [
        { type: "heading", text: "Windows veya macOS’ta ilk bağlantı" },
        {
          type: "list",
          ordered: true,
          items: [
            { text: "Önce Kurulum sayfasındaki resmi sürüm paketiyle motoru kur ve `doctor` çıktısını incele." },
            { text: "Antigravity’de kasa klasörünü çalışma alanı olarak aç. Klasöre güven adımında açtığın yolu ve istenen komutları gözden geçir." },
            { text: "Yeni oturumda `beyin` becerisini açıkça kullan. Benzersiz, gizli olmayan bir değeri kaydedip dosyanın diskte oluştuğunu kontrol et." },
          ],
        },
        { type: "heading", text: "Kural ve beceri dosyaları" },
        {
          type: "paragraph",
          text: "Antigravity IDE’de Customizations → Rules bölümünden yüklü kuralları inceleyebilirsin. Resmi belgeye göre `.agents/rules/` çalışma alanı kurallarına, `.agents/skills/` becerilere ayrılır. Global düzen için kullandığın Antigravity yüzeyinin (App, CLI, IDE) belgelediği konumları kullan.",
        },
        { type: "heading", text: "Diğer projeler ve ajanlar" },
        {
          type: "paragraph",
          text: "Avenox’un global köprü belgesi Antigravity, Codex ve Claude Code için seçilen proje köklerine göre bağlantı kurmayı anlatır. İlk test için tek proje seç. Eşzamanlı aynı notu güncellemek yerine önce yazan istemcinin çıktısını denetleyip diğer istemciye geç.",
        },
        {
          type: "callout",
          title: "Başarı kontrolü",
          body: "Yeni oturumda sentetik değeri kaynağıyla getir. Bilgi bulunamıyorsa çalışma alanını, reddedilen komutları ve diskteki kaydı incele. Antigravity’nin başarı mesajı tek başına disk yazımını kanıtlamaz.",
          variant: "warning",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q6-1',
      question: "Ajan «başarılı» dediğinde kayıt için hangi kanıtı ararsın?",
      options: [
        "Beklenen dosya ve yeni oturumda kaynaklı geri çağırma",
        "Sadece çıkış kodu",
        "Kural başlığının renkli olması",
      ],
      correctIndex: 0,
      explanation: "Dosya ve yeni oturum testi yazmayı ve sonradan okumayı ayrı ayrı sınar.",
    },
  ],
};
