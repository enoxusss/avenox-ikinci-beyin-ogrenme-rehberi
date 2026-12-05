import React, { useState } from 'react';
import { SimChip, SimShell } from './sim/SimShell';

interface Choice {
  label: string;
  correct: boolean;
  feedback: string;
}

interface Case {
  id: string;
  title: string;
  os: string;
  output: string[];
  question: string;
  choices: Choice[];
  fix: string[];
  avoid: string;
}

const CASES: Case[] = [
  {
    id: 'errno2',
    title: '[Errno 2] install_v3.py bulunamadı',
    os: 'Windows · PowerShell',
    output: ['PS C:\\Notlar\\Beynim> py -3 scripts/install_v3.py --vault "C:\\Notlar\\Beynim"', "C:\\...\\python.exe: can't open file 'C:\\Notlar\\Beynim\\scripts\\install_v3.py': [Errno 2] No such file or directory"],
    question: 'Hatanın asıl nedeni ne?',
    choices: [
      { label: 'Python bozuk, yeniden kurmalıyım', correct: false, feedback: 'Python çalıştı ve dosyayı aradı. Sorun yorumlayıcıda değil.' },
      { label: 'Komut kasa klasöründe çalıştı; kurucu açılmış paket klasöründe', correct: true, feedback: 'Doğru. Göreli yol bulunduğun klasöre göre çözülür. İstem satırındaki yol kasayı gösteriyor.' },
      { label: 'Dosyayı kasaya kopyalamalıyım', correct: false, feedback: 'Kurucuyu kasaya taşımak gerekmez. Paket klasöründe çalıştırıp --vault ile kasayı gösterirsin.' },
    ],
    fix: ['ZIP’i açtığın klasöre geç: `cd "$HOME\\Downloads\\beyin-v3-3.20.0"`', '`dir scripts` ile install_v3.py’yi gör', '`py -3 scripts/install_v3.py --vault "C:\\Notlar\\Beynim"`'],
    avoid: 'Rastgele klasörlere kurucu kopyalamak veya “Source code” arşivinden kurmak.',
  },
  {
    id: 'doctor',
    title: 'Doctor çıktısı: bilgi mi, hata mı?',
    os: 'Her sistem · kasa kökü',
    output: ['Bakmanız gereken 1 şey var.', 'Beyin 3.20.0', 'Hiç oturum gözlenmemiş istemciler: Kiro, OpenCode, Pi', 'hook_paths: ok', 'Codex: yeni hook tanımları /hooks ile onay bekliyor'],
    question: 'Hangi satır gerçekten eylem gerektiriyor?',
    choices: [
      { label: '“Hiç oturum gözlenmemiş istemciler: Kiro, OpenCode, Pi”', correct: false, feedback: 'Bilgi satırı. Bu istemcileri kullanmıyorsan normal.' },
      { label: '“Beyin 3.20.0”', correct: false, feedback: 'Kurulu sürüm. Bilgi.' },
      { label: '“Codex: yeni hook tanımları /hooks ile onay bekliyor”', correct: true, feedback: 'Doğru. Codex’te hook’lar sen onaylamadan çalışmaz. Üstteki “1 şey” budur.' },
    ],
    fix: ['Codex’i kasada aç ve `/hooks` yaz', 'Tanımları incele (Base64 komutları EncodedCommand laboratuvarında çöz)', 'Onayla, yeni oturum aç, `doctor --human`’ı yeniden çalıştır'],
    avoid: 'Her satırı hata sanıp kurulumu silmek. En üst satır kaç şeye bakman gerektiğini söyler.',
  },
  {
    id: 'trust',
    title: 'Klasöre güvendim ama hook çalışmıyor',
    os: 'Codex / Claude Code',
    output: ['✓ Bu klasöre güveniyorsun (workspace trust)', '… yeni oturum: ilk mesajda Beyin açılış bağlamı yok'],
    question: 'Ne eksik?',
    choices: [
      { label: 'Klasör güveni yeterli, Beyin bozuk', correct: false, feedback: 'Klasör güveni ve hook güveni ayrı onaylardır.' },
      { label: 'Hook tanımları ayrıca onaylanmalı (Codex: /hooks)', correct: true, feedback: 'Doğru. Klasöre güvenmek proje hook’larının çalışmasına otomatik izin vermez.' },
      { label: 'Bütün izinleri kalıcı olarak açmalıyım', correct: false, feedback: 'Gereksiz ve riskli. Yalnız Beyin’in hook tanımlarını incele ve onayla.' },
    ],
    fix: ['Codex’te `/hooks`, Claude Code’da proje ayarlarındaki hook’ları incele', 'Onaydan sonra yeni oturum aç', 'Otomatik testi yap: hiçbir şey söylemeden ilk cevapta kasadaki son oturumdan bir ayrıntı geliyor mu?'],
    avoid: '“Tüm izinleri ver” veya güvenlik onaylarını kapatmak.',
  },
  {
    id: 'codex-desktop',
    title: 'Manuel hafıza çalışıyor, otomatik hook belirsiz',
    os: 'Codex Desktop',
    output: ['sen › beyin skill’ini kullan, örnek projede hangi dili seçmiştik?', 'ajan › Python, kaynak: notes/ornek-karar.md ✓', 'yeni oturum, ipucu vermeden: açılış bağlamı görünmüyor'],
    question: 'Bu durumu nasıl yorumlamalısın?',
    choices: [
      { label: 'Kurulum başarısız', correct: false, feedback: 'Skill ve CLI çalışıyor: manuel hafıza kanıtlandı.' },
      { label: 'Manuel yol doğrulandı; otomatik hook teslimi ayrıca doğrulanmalı', correct: true, feedback: 'Doğru. Resmî belge, Codex Desktop’ta otomatik hook teslimini henüz doğrulanmış saymaz.' },
      { label: 'Her şey otomatik çalışıyor demektir', correct: false, feedback: 'Açık skill kullanımı ile otomatik hook teslimi aynı şey değildir.' },
    ],
    fix: ['Codex CLI ile aynı kasada dene (CLI’da hook teslimi doğrulanmış)', 'Desktop’ta manuel akışla devam et: “beyin skill’ini kullan” diye başla', 'doctor’daki gözlenen oturum satırına bak'],
    avoid: 'Otomatik çalıştığını varsaymak ve kayıtları kontrol etmemek.',
  },
  {
    id: 'state-sandbox',
    title: 'AppData / state klasörüne yazılamıyor',
    os: 'Windows · ajan sandbox’ı',
    output: ['$ py -3 beyin.py sync', '! State dizinine yazma izni reddedildi: C:\\Users\\deniz\\AppData\\Local\\beyin-v3\\4f1c…', '  Kontrol edilecek yer yukarıda.'],
    question: 'En doğru çözüm?',
    choices: [
      { label: 'Sandbox’ı tamamen kapatmak', correct: false, feedback: 'Bütün komutlar için korumayı kaldırır. Gerekmez.' },
      { label: 'Komutu kendi terminalinde çalıştırmak veya yalnız bu komuta izin vermek', correct: true, feedback: 'Doğru. State kasa dışındadır, sandbox varsayılan olarak oraya izin vermeyebilir.' },
      { label: 'State klasörünü kasanın içine taşımak', correct: false, feedback: 'State kasa dışında tutulur; eşitlenen dosya gibi davranmamalı.' },
    ],
    fix: ['Komutu kendi PowerShell’inde kasa kökünde çalıştır', 'Veya istemcinin onay ekranında yalnız bu `beyin.py` komutuna izin ver', 'Hook’lar sandbox dışında çalışır; oturum hook’ları bundan etkilenmez'],
    avoid: 'Sandbox’ı ve izin sistemini topyekûn devre dışı bırakmak.',
  },
  {
    id: 'vite-mac',
    title: 'macOS’ta Vite “Permission denied”',
    os: 'macOS · Terminal',
    output: ['$ npm run dev', 'sh: .../node_modules/.bin/vite: Permission denied'],
    question: 'Bu eğitim sitesini Windows’tan kopyaladın. Neden?',
    choices: [
      { label: 'Vite macOS’ta çalışmaz', correct: false, feedback: 'Vite macOS’ta çalışır.' },
      { label: 'Windows’ta kurulmuş node_modules taşındı: çalıştırma izinleri ve yerel ikililer uyumsuz', correct: true, feedback: 'Doğru. esbuild/rollup gibi paketler işletim sistemine özel ikili indirir; Windows’taki kopya macOS’ta çalışmaz.' },
      { label: 'sudo ile çalıştırmalıyım', correct: false, feedback: 'sudo sorunu çözmez, dosya sahipliğini bozabilir.' },
    ],
    fix: ['`rm -rf node_modules`', '`npm ci` (package-lock.json’a göre temiz kurulum)', '`npm run dev`. Projeyi taşırken node_modules’ü kopyalama'],
    avoid: '`chmod -R 777` veya `sudo npm` kullanmak.',
  },
  {
    id: 'python',
    title: '“py” bulunamadı veya Python 3.10',
    os: 'Windows / macOS',
    output: ["py : The term 'py' is not recognized…", '$ python3 --version', 'Python 3.10.12'],
    question: 'Ne yapmalısın?',
    choices: [
      { label: 'Python 3.11+ kurup terminali yeniden açmak', correct: true, feedback: 'Doğru. Beyin Python 3.11+ ister. Kurulumdan sonra yeni terminal PATH’i yeniler.' },
      { label: 'Kurucunun sürüm kontrolünü düzenlemek', correct: false, feedback: 'Desteklenmeyen sürümde garanti yoktur.' },
      { label: 'Microsoft Store’daki rastgele bir kopyayı kullanmak', correct: false, feedback: 'Resmî python.org kurulumu veya paket yöneticisi tercih edilmeli.' },
    ],
    fix: ['Windows: python.org’dan 3.11+ kur, “py launcher” seçili olsun', 'macOS: `brew install python@3.13` veya python.org paketi', '`py -3 --version` / `python3 --version` ile doğrula'],
    avoid: 'Sürüm kontrolünü atlatmaya çalışmak.',
  },
];

export const TroubleshootSim: React.FC = () => {
  const [caseId, setCaseId] = useState(CASES[0].id);
  const [picked, setPicked] = useState<number | null>(null);
  const c = CASES.find((x) => x.id === caseId) ?? CASES[0];
  const solved = picked !== null && c.choices[picked].correct;

  return (
    <SimShell
      title="Hata çıktısından çözüme"
      subtitle="Gerçek kurulumlarda görülen çıktılar. Bir vaka seç, çıktıyı oku, nedeni bul."
      scope="Örnek çıktılar. Hiçbir komut çalışmaz. Çözümler güvenlik ayarlarını kapatmayı önermez."
    >
      <div className="sim-select-row" role="group" aria-label="Vaka">
        {CASES.map((x) => (
          <button key={x.id} type="button" className="sim-btn" aria-pressed={caseId === x.id} onClick={() => { setCaseId(x.id); setPicked(null); }}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="sim-fade" key={caseId}>
        <SimChip tone="muted">{c.os}</SimChip>
        <pre className="sim-term" style={{ marginTop: 8 }}>
          {c.output.map((l, i) => (
            <div key={i} className={/Errno|denied|not recognized|reddedildi/i.test(l) ? 't-err' : /✓|ok\b/.test(l) ? 't-ok' : /bekliyor|!/.test(l) ? 't-warn' : undefined}>{l}</div>
          ))}
        </pre>
        <p style={{ fontWeight: 650, margin: '14px 0 8px' }}>{c.question}</p>
        <div className="sim-grid" style={{ gap: 6 }}>
          {c.choices.map((ch, i) => (
            <button
              key={ch.label}
              type="button"
              className="sim-btn"
              style={{ justifyContent: 'flex-start', textAlign: 'left', minHeight: 44, borderColor: picked === i ? (ch.correct ? 'var(--success)' : 'var(--danger)') : undefined }}
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
            >
              {ch.label}
            </button>
          ))}
        </div>
        {picked !== null && (
          <p className="sim-explain" data-tone={solved ? 'success' : 'danger'}>{c.choices[picked].feedback}</p>
        )}
        {solved && (
          <div className="sim-grid sim-grid-2 sim-fade" style={{ marginTop: 10 }}>
            <div className="sim-panel">
              <h4>Çözüm</h4>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem' }}>
                {c.fix.map((f) => <li key={f}>{f.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}</li>)}
              </ol>
            </div>
            <div className="sim-panel">
              <h4>Yapma</h4>
              <p>{c.avoid}</p>
            </div>
          </div>
        )}
      </div>
    </SimShell>
  );
};
