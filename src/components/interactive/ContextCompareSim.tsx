import React, { useState } from 'react';
import { SimChip, SimShell } from './sim/SimShell';

type Model = 'guclu' | 'orta';
type Ctx = 'bos' | 'daginik' | 'kaliteli';
type Task = 'kisisel' | 'genel' | 'arac';

const MODELS: Record<Model, string> = { guclu: 'Güçlü model', orta: 'Daha hafif model' };
const CTXS: Record<Ctx, string> = { bos: 'Boş klasör', daginik: 'Dağınık, eski notlar', kaliteli: 'Kaliteli, kaynaklı notlar' };
const TASKS: Record<Task, { label: string; prompt: string }> = {
  kisisel: { label: 'Kişiye özel', prompt: 'Bugün ne yapmam gerekiyor?' },
  genel: { label: 'Genel bilgi', prompt: 'React’te useEffect temizleme fonksiyonu ne işe yarar?' },
  arac: { label: 'Araç gerektiren', prompt: 'Faturam testlerini çalıştır ve kırılanı düzelt.' },
};

type Level = 'yüksek' | 'orta' | 'düşük';

function evaluate(model: Model, ctx: Ctx, task: Task): { answer: string; factors: [string, Level][]; lesson: string } {
  if (task === 'kisisel') {
    const answer =
      ctx === 'bos'
        ? 'Seni ve projelerini bilmiyorum. Genel bir verimlilik listesi önerebilirim: önceliklerini yaz, en önemli üç işi seç…'
        : ctx === 'daginik'
          ? 'Notlarda “Stripe entegrasyonunu bitir” görünüyor (Eylül). Ayrıca iki farklı teslim tarihi var, hangisi güncel emin değilim.'
          : 'Threads.md’de açık iki iş var: e-fatura entegrasyonu (Faturam, yarın teslim) ve Ayşe’nin tasarım geri bildirimi. Son oturum testlerin yarıda kaldığını söylüyor. Kaynak: Last-Session.md, Threads.md.';
    return {
      answer,
      factors: [
        ['Kişiselleştirme', ctx === 'kaliteli' ? 'yüksek' : ctx === 'daginik' ? 'orta' : 'düşük'],
        ['Yanlış/eski bilgi riski', ctx === 'daginik' ? 'yüksek' : ctx === 'bos' ? 'düşük' : 'düşük'],
        ['Modelin katkısı', model === 'guclu' ? 'orta' : 'orta'],
      ],
      lesson:
        'Bu soruda belirleyici olan veridir. Bağlam yoksa en güçlü model bile yalnız genel konuşabilir. Dağınık notlar ise çelişkili ya da eski bilgiyi güvenle sunma riskini getirir.',
    };
  }
  if (task === 'genel') {
    return {
      answer:
        model === 'guclu'
          ? 'Temizleme fonksiyonu efekt yeniden çalışmadan önce ve bileşen kaldırılırken çağrılır. Abonelikleri, zamanlayıcıları ve dinleyicileri bırakır. StrictMode’da çift çalıştırma bu yüzden sorun çıkarmaz…'
          : 'Bileşen kaldırılınca çalışır ve zamanlayıcı gibi şeyleri temizler.',
      factors: [
        ['Kişiselleştirme', ctx === 'kaliteli' ? 'orta' : 'düşük'],
        ['Cevap derinliği', model === 'guclu' ? 'yüksek' : 'orta'],
        ['Bağlamın katkısı', ctx === 'kaliteli' ? 'orta' : 'düşük'],
      ],
      lesson:
        'Genel bilgide modelin kendi bilgisi ve akıl yürütmesi öne çıkar. Notlar en çok “bizim projede bu kalıbı nasıl kullanıyoruz” gibi yerel tercihleri ekler. Beyin köprüsü de genel teknik soruda arama gerekmediğini söyler.',
    };
  }
  return {
    answer:
      'Araç erişimi yoksa model testleri çalıştıramaz. Yalnız olası nedenleri tahmin eder. Araç varsa: ' +
      (ctx === 'kaliteli' ? 'notlardaki “pnpm test:unit, DB için docker compose up” talimatıyla doğru komutu ilk denemede seçer.' : 'komutu deneme yanılmayla bulur ve ortam kurulumunda takılabilir.'),
    factors: [
      ['Araç erişimi (kabuk, dosya)', 'yüksek'],
      ['Çok adımlı düzeltme becerisi', model === 'guclu' ? 'yüksek' : 'orta'],
      ['Proje bağlamının katkısı', ctx === 'kaliteli' ? 'yüksek' : 'orta'],
    ],
    lesson: 'Uygulama işinde üç etken birlikte çalışır: araç izni, modelin çok adımlı becerisi ve doğru komutu söyleyen proje notu. Biri eksikse diğerleri onu tam telafi etmez.',
  };
}

export const ContextCompareSim: React.FC = () => {
  const [task, setTask] = useState<Task>('kisisel');
  const [left, setLeft] = useState<{ model: Model; ctx: Ctx }>({ model: 'guclu', ctx: 'bos' });
  const [right, setRight] = useState<{ model: Model; ctx: Ctx }>({ model: 'orta', ctx: 'kaliteli' });

  const Column: React.FC<{ side: 'A' | 'B'; value: { model: Model; ctx: Ctx }; onChange: (v: { model: Model; ctx: Ctx }) => void }> = ({ side, value, onChange }) => {
    const r = evaluate(value.model, value.ctx, task);
    return (
      <div className="sim-panel">
        <h4>Senaryo {side}</h4>
        <div className="sim-select-row" role="group" aria-label={`Senaryo ${side} modeli`}>
          {(Object.keys(MODELS) as Model[]).map((m) => (
            <button key={m} type="button" className="sim-btn" aria-pressed={value.model === m} onClick={() => onChange({ ...value, model: m })}>{MODELS[m]}</button>
          ))}
        </div>
        <div className="sim-select-row" role="group" aria-label={`Senaryo ${side} bağlamı`}>
          {(Object.keys(CTXS) as Ctx[]).map((c) => (
            <button key={c} type="button" className="sim-btn" aria-pressed={value.ctx === c} onClick={() => onChange({ ...value, ctx: c })}>{CTXS[c]}</button>
          ))}
        </div>
        <pre className="sim-term sim-fade" key={`${task}-${value.model}-${value.ctx}`}>{r.answer}</pre>
        <div style={{ display: 'grid', gap: 6, marginTop: 10 }}>
          {r.factors.map(([label, level]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
              <span>{label}</span>
              <SimChip tone={level === 'yüksek' ? (label.includes('risk') ? 'danger' : 'success') : level === 'orta' ? 'warning' : 'muted'}>{level}</SimChip>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const lesson = evaluate(right.model, right.ctx, task).lesson;

  return (
    <SimShell
      title="Güçlü model + zayıf bağlam mı, hafif model + kaliteli bağlam mı?"
      subtitle="Görev türünü seç, iki senaryoyu yan yana karşılaştır. Cevaplar temsilî örneklerdir."
      scope="Temsilî örnekler. Ölçüm veya benchmark değildir; gerçek sonuç modele, göreve, bağlama ve araç iznine göre değişir."
    >
      <div className="sim-select-row" role="group" aria-label="Görev türü">
        {(Object.keys(TASKS) as Task[]).map((t) => (
          <button key={t} type="button" className="sim-btn" aria-pressed={task === t} onClick={() => setTask(t)}>
            {TASKS[t].label}
          </button>
        ))}
      </div>
      <pre className="sim-term" style={{ marginBottom: 12 }}><span className="t-prompt">›</span> {TASKS[task].prompt}</pre>
      <div className="sim-grid sim-grid-2">
        <Column side="A" value={left} onChange={setLeft} />
        <Column side="B" value={right} onChange={setRight} />
      </div>
      <p className="sim-explain">{lesson}</p>
    </SimShell>
  );
};
