import { Module } from '../types/academy';

/** Kalıcı öğrenme. Kaynaklar: PREFERENCES.md (receipt öğrenim satırı), RUNTIME.md (learn, feedback), UPDATE.md (skills-local), release 3.12/3.18/3.19/3.20. */
export const module13Learning: Module = {
  id: 'module-13',
  number: 13,
  shortTitle: 'Kalıcı Öğrenme & Skill',
  title: 'Bir kez söyle, kural olsun',
  category: 'Öğrenme',
  description:
    'Geri bildirimin öğrenim adayına, adayın kurala veya nota, tekrarlanan işin skill’e dönüşmesi. Kapsam, bütçe ve düzeltme.',
  iconName: 'GraduationCap',
  lessons: [
    {
      id: 'm13-l1',
      sourceIds: ['avenox-preferences', 'avenox-runtime', 'video-237'],
      title: 'Geri bildirimden kurala',
      subtitle: 'Videonun 14:18 bölümündeki fikri adım adım izle: düzeltme, aday, onay, yerleşim, sonraki oturum.',
      estimatedMinutes: 14,
      difficulty: 'Orta',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Receipt özetinde kalıcı öğrenim ayrı satırda beyan edilir: `Öğrenilen: <tek cümle>`.',
        'Öğrenim yoksa gerekçe yazılır: `Öğrenilen: yok (rutin kontrol)`.',
        '`learn --candidate` adayı deftere yazar; kural olup olmayacağına sen karar verirsin.',
        'Kurallar açılış bütçesinin en fazla yarısını kullanır. `<!-- beyin:pin -->` kırpılmayı önler.',
      ],
      blocks: [
        {
          type: 'paragraph',
          text: 'Videonun 07:27 “Bana itiraz etti” ve 14:18 “Bir kez söyle, kural olsun” bölümleri aynı mekanizmayı gösterir: ajan, daha önce kaydedilmiş bir kurala aykırı bir isteğe itiraz eder, çünkü kural her oturumun açılışında gelir. Bu “kendini eğiten model” değildir. Model ağırlıkları değişmez; değişen, kasadaki Markdown dosyalarıdır.',
        },
        { type: 'widget', widgetId: 'learning-pipeline' },
        { type: 'heading', text: 'Nereye yazılır?' },
        {
          type: 'table',
          headers: ['Öğrenim', 'Hedef', 'Açılışta'],
          rows: [
            ['Her işte geçerli tercih', '`Kurallar.md` (kasa kökü düzeni)', 'Her oturumda, kural payı içinde'],
            ['Yalnız bir projede geçerli', '`🏰 300-Projects/<proje>/Kurallar.md` + `[kapsam: proje]`', 'Yalnız o projenin oturumlarında'],
            ['Uzun gerekçe, örnekler', '`Kurallar-Detay.md` (3.20 yeni kurulum)', 'Açılışa girmez; gerektiğinde okunur'],
            ['Bilgi, kavram, ders', '`knowledge/` altında damıtılmış not', 'Mesaja göre aramayla'],
            ['Tekrarlanan iş akışı', 'Skill veya `.agents/skills-local/<skill>.md` eki', 'Skill kullanılınca'],
          ],
        },
        {
          type: 'code',
          code: {
            language: 'bash',
            filename: 'Öğrenim aday defteri',
            code: '# Oturumda bir aday bırak\npython3 beyin.py learn --session <oturum> --candidate "Commit mesajları Türkçe" --source knowledge/git-kurallari.md\n\n# Adayları listele\npython3 beyin.py learn --list\npython3 beyin.py learn --list --session <oturum>\n\n# Adayı kapat\npython3 beyin.py learn --resolve distilled   # damıtıldı\npython3 beyin.py learn --resolve discarded   # vazgeçildi',
            explanation: 'Aday defteri 3.12.0 ile geldi (#395). Stop kancası, `Öğrenilen:` beyanı olan ama knowledge notu yazılmamış oturumda bir kez hatırlatır.',
          },
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Bütçe ve sabitleme',
          body: 'Kurallar açılış bütçesinin en fazla yarısını kullanır. Sığmayan madde kırpılır ve `doctor` bunu söyler. Asla kırpılmaması gereken maddeye `<!-- beyin:pin -->` ekle (3.18.0). Sabitli maddeler de kural payının en fazla yarısını kullanabilir.',
          verification: 'verified',
        },
      ],
    },
    {
      id: 'm13-l2',
      sourceIds: ['avenox-update', 'avenox-runtime', 'rel-3-19'],
      title: 'Skill’ler, yerel ekler ve not geri bildirimi',
      subtitle: 'Resmî skill’i düzenlemeden kendi kuralını eklemek ve yanlış notu işaretlemek.',
      estimatedMinutes: 10,
      difficulty: 'İleri',
      verificationSummary: 'verified',
      keyTakeaways: [
        'Resmî skill dosyasını (`SKILL.md`) düzenleme; güncelleme çakışma üretir.',
        'Kasana özel ekler `.agents/skills-local/<skill>.md` içine yazılır ve güncellemede korunur.',
        '`beyin.py feedback <not> ok|wrong|stale --session S` notu düzenlemez, yerel sayacı artırır.',
        'Rüya paketi (main, yayımlanmamış) onaylı bakım önerileri üretir; kararlı sürümde yoktur.',
      ],
      blocks: [
        { type: 'heading', text: 'Yerel skill ekleri (3.19)' },
        {
          type: 'code',
          code: {
            language: 'markdown',
            filename: '.agents/skills-local/beyin-doktor.md',
            code: '# Kasama özel doktor kuralları\n\n- doctor çıktısını önce Türkçe özetle, sonra ayrıntıya gir.\n- Codex hook onayı bekleniyorsa bunu ilk madde olarak söyle.',
            explanation: 'Ek, aynı skill’in bütün istemcilerdeki kopyaları için geçerlidir. Güvenlik ve onay kuralları dışında çelişkide eke öncelik verilir. `doctor --human` ekleri ve değişen yönetilen dosyaları gösterir.',
          },
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Daha önce SKILL.md düzenlediysen',
          body: 'Önce eklediğin paragrafı ek dosyasına al, sonra değişen her kopyayı kurulu sürümün temiz içeriğine döndür. Eski bir sürüme geri dönersen o sürümün skill’leri eki kendiliğinden okumaz.',
        },
        { type: 'heading', text: 'Not geri bildirimi' },
        {
          type: 'code',
          code: {
            language: 'bash',
            code: 'python3 beyin.py feedback knowledge/paket-yoneticisi.md stale --session <oturum>\npython3 beyin.py feedback knowledge/paket-yoneticisi.md ok --session <oturum>',
          },
        },
        {
          type: 'list',
          items: [
            { label: 'ok', text: 'Not işe yaradı. Sık sunulan ama hiç `ok` almayan notlar `doctor` özetinde görünür.' },
            { label: 'wrong', text: 'Not yanlış bilgi içeriyor. Notu ayrıca düzelt veya `superseded` yap.' },
            { label: 'stale', text: 'Not eskimiş. `beyin-kontrol` ile gözden geçir.' },
            { label: 'Oturum', text: 'Hook’un `Receipt session` değerini kullan. Hedef o oturumda sunulan notlardan biriyle tekil eşleşmezse komut hata verir.' },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Başarı kontrolü',
          body: 'Bir test kasasında “commit mesajlarını Türkçe yaz” kuralını ekle, yeni oturum aç ve İngilizce commit mesajı iste. Ajan kurala dayanarak itiraz ediyorsa ve kaynak olarak `Kurallar.md`’yi gösteriyorsa mekanizma çalışıyor.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q13-1',
      question: 'Videodaki “kendini eğiten yapay zeka” ifadesi teknik olarak neyi anlatır?',
      options: ['Model ağırlıklarının güncellenmesini', 'Kasadaki kural ve not dosyalarının güncellenip her açılışta gelmesini', 'Bulutta ince ayarı'],
      correctIndex: 1,
      explanation: 'Değişen model değil, kasadaki Markdown dosyalarıdır.',
    },
    {
      id: 'q13-2',
      question: 'Resmî bir skill’e kasana özel kural eklemenin doğru yeri neresi?',
      options: ['`SKILL.md` dosyasının sonu', '`.agents/skills-local/<skill>.md`', '`beyin.py` içi'],
      correctIndex: 1,
      explanation: 'Yerel ekler güncellemede korunur.',
    },
    {
      id: 'q13-3',
      question: 'Kural payı dolduğunda bir maddenin kırpılmaması için ne kullanılır?',
      options: ['`<!-- beyin:pin -->`', 'Büyük harf', '`[önemli]`'],
      correctIndex: 0,
      explanation: '3.18.0 ile gelen sabitleme işareti.',
    },
  ],
};
