import React, { useState } from 'react';
import { useStepPlayer } from '../../hooks/useStepPlayer';
import { SimChip, SimShell } from './sim/SimShell';

type Scope = 'genel' | 'proje' | 'tek';

const STEPS = ['Geri bildirim', 'Kapsam', 'Hedef dosya', 'Receipt / aday', 'Sonraki oturum', 'Skill mi?', 'Yanlışsa'];

const FEEDBACK = 'Faturam’da migration dosyalarını elle düzenleme. Her zaman prisma migrate kullan.';

export const LearningPipelineSim: React.FC = () => {
  const player = useStepPlayer(STEPS.length, 3400);
  const [scope, setScope] = useState<Scope>('proje');
  const [pinned, setPinned] = useState(false);
  const [ruleCount, setRuleCount] = useState(14);

  const openingBudget = 4000;
  const rulesShare = openingBudget / 2;
  const rulesChars = ruleCount * 140;
  const overflow = Math.max(0, rulesChars - rulesShare);

  return (
    <SimShell
      title="Bir kez söyle, kural olsun: geri bildirimden kalıcı öğrenime"
      subtitle="Aynı düzeltmenin hangi dosyaya, hangi kapsamla ve ne bedelle yazıldığını adım adım izle."
      player={player}
      stepLabels={STEPS}
    >
      <div className="sim-fade" key={`${player.step}-${scope}`}>
        {player.step === 0 && (
          <>
            <pre className="sim-term"><span className="t-prompt">sen ›</span> {FEEDBACK}</pre>
            <p className="sim-explain">
              Beyin skill’i, açık bir düzeltmeyi <strong>beklemeden</strong> 1–2 satırlık, tarihli bir kurala çevirmeyi söyler. Ama önce bunun nereye ait olduğuna karar verilir. Konuşma transkriptinden kendiliğinden kural çıkarmak ise yasaktır.
            </p>
          </>
        )}
        {player.step === 1 && (
          <>
            <p style={{ fontSize: '0.92rem' }}>Bu düzeltme kimin için geçerli? (Seçimin sonraki adımları değiştirir.)</p>
            <div className="sim-select-row">
              <button type="button" className="sim-btn" aria-pressed={scope === 'proje'} onClick={() => setScope('proje')}>Tek proje (Faturam)</button>
              <button type="button" className="sim-btn" aria-pressed={scope === 'genel'} onClick={() => setScope('genel')}>Her işte geçerli</button>
              <button type="button" className="sim-btn" aria-pressed={scope === 'tek'} onClick={() => setScope('tek')}>Tek seferlik istek</button>
            </div>
            <p className="sim-explain" data-tone={scope === 'tek' ? 'warning' : undefined}>
              {scope === 'proje' && 'Doğru seçim: kural yalnız Faturam’a ait. Genel Kurallar.md’yi her oturumda şişirmemek için proje dosyasına yazılır.'}
              {scope === 'genel' && 'Her işte geçerli kural tam metniyle Kurallar.md’ye girer. Bu dosya her oturum başında karakter bütçesiyle yüklendiği için her satırın bir bedeli vardır.'}
              {scope === 'tek' && 'Tek seferlik biçim isteği evrensel kural yapılmaz. Gereksiz kural, sonraki oturumlarda bağlam yer ve başka işleri bozabilir.'}
            </p>
          </>
        )}
        {player.step === 2 && (
          <div className="sim-grid sim-grid-2">
            {scope === 'proje' && (
              <>
                <div className="sim-panel">
                  <h4>🏰 300-Projects/Faturam/Kurallar.md</h4>
                  <pre className="sim-term">{`- Migration dosyalarını elle düzenleme; prisma migrate kullan.
  **neden:** elle düzenleme şema geçmişini bozdu (2026-12-03)`}</pre>
                </div>
                <div className="sim-panel">
                  <h4>🔮 850-Companion/Kurallar.md (tek satır)</h4>
                  <pre className="sim-term">{`- [kapsam: faturam] faturam işinde önce
  🏰 300-Projects/Faturam/Kurallar.md dosyasını oku.`}</pre>
                </div>
              </>
            )}
            {scope === 'genel' && (
              <div className="sim-panel" style={{ gridColumn: '1 / -1' }}>
                <h4>🔮 850-Companion/Kurallar.md</h4>
                <pre className="sim-term">{`- Veritabanı migration'larını elle düzenleme; aracın kendi komutunu kullan. (2026-12-03)
  Ayrıntı: [[Kurallar-Detay]]`}</pre>
                <p style={{ marginTop: 8 }}>Uzun gerekçe <code>Kurallar-Detay.md</code>’ye tarihiyle kopyalanır (V3.20.0 yeni kurulumlarında hazır gelir). Benzer kural varsa birleştirilir, çelişen açıklanarak düzeltilir.</p>
              </div>
            )}
            {scope === 'tek' && (
              <div className="sim-panel" style={{ gridColumn: '1 / -1' }}>
                <h4>Kural yazılmaz</h4>
                <p>Ajan bu oturumda uyar. İstersen bilgi notuna “bu projede migration aracı prisma” diye <em>bilgi</em> olarak yazılabilir. Bilgi notu aramayla bulunur, kural gibi her oturumda yüklenmez.</p>
              </div>
            )}
          </div>
        )}
        {player.step === 3 && (
          <div className="sim-grid sim-grid-2">
            <div className="sim-panel">
              <h4>Receipt (iş sonucu kaydı)</h4>
              <pre className="sim-term">{`{"event_id":"faturam-migr-kural-1",
 "summary":"Migration kuralı eklendi.\\nÖğrenilen: ${scope === 'tek' ? 'yok (tek seferlik istek)' : 'migration elle düzenlenmez'}",
 "refs":["${scope === 'genel' ? '🔮 850-Companion/Kurallar.md' : '🏰 300-Projects/Faturam/Kurallar.md'}"]}`}</pre>
              <p style={{ marginTop: 8 }}>Receipt ajanın yazdığı bir <strong>iddiadır</strong>. V3.20.0’da receipt sonucu <code>evidence</code> alanıyla (verified / partial / claim_only) yazım kaydına bakar.</p>
            </div>
            <div className="sim-panel">
              <h4>Henüz emin değilsen: aday defteri</h4>
              <pre className="sim-term"><span className="t-prompt">$</span> beyin.py learn --session S --candidate "Migration için prisma migrate" --source notes/kaynak.md --scope faturam{'\n'}<span className="t-prompt">$</span> beyin.py learn --list</pre>
              <p style={{ marginTop: 8 }}>Aday kalıcı not değildir. Yerel defterde bekler, olgunlaşınca knowledge notuna damıtılır. <code>--scope</code> verilmezse aday global olur.</p>
            </div>
          </div>
        )}
        {player.step === 4 && (
          <>
            <p style={{ fontSize: '0.92rem' }}>
              Yeni oturumda <code>SessionStart</code> Kurallar.md’yi açılış bütçesiyle yükler. Kurallar açılış payının en fazla <strong>yarısını</strong> kullanır. Kural sayısını değiştir ve kırpılmayı izle:
            </p>
            <label className="sim-label" htmlFor="rule-count">Kurallar.md madde sayısı: {ruleCount}</label>
            <input id="rule-count" type="range" min={4} max={40} value={ruleCount} onChange={(e) => setRuleCount(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--accent)' }} />
            <div style={{ height: 14, borderRadius: 999, background: 'var(--surface-3)', overflow: 'hidden', marginTop: 8, display: 'flex' }} aria-hidden="true">
              <div style={{ width: `${Math.min(100, (rulesChars / openingBudget) * 100)}%`, background: overflow ? 'var(--warning)' : 'var(--accent)', transition: 'width 0.25s' }} />
            </div>
            <p style={{ fontSize: '0.84rem', marginTop: 6 }}>
              ~{rulesChars} karakter kural · pay {rulesShare} · {overflow ? <SimChip tone="warning">{overflow} karakter kırpılır</SimChip> : <SimChip tone="success">tamamı sığıyor</SimChip>}
            </p>
            <label className="sim-btn" style={{ cursor: 'pointer', marginTop: 6 }}>
              <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} style={{ accentColor: 'var(--accent)' }} />
              Kritik maddeye <code>&lt;!-- beyin:pin --&gt;</code> ekle
            </label>
            <p className="sim-explain">
              {pinned
                ? 'Sabitlenen maddeler bütçe dolduğunda tam görünür (V3.18.0+). Sığmayanı doctor söyler. Kod bloğundaki örnek işaret sabitlemez.'
                : 'Uzun dosyada önce gerekçeler, sonra ortadaki kurallar kırpılır. Kırpılan kural modele hiç ulaşmayabilir: gereksiz kural, önemli kuralı dışarıda bırakabilir.'}
            </p>
          </>
        )}
        {player.step === 5 && (
          <div className="sim-grid sim-grid-3">
            <div className="sim-panel">
              <h4>Kural</h4>
              <p>Kısa kısıt. <strong>Her oturum</strong> açılışta yüklenir. Bedeli sürekli bağlamdır.</p>
              <SimChip tone="accent">Kurallar.md</SimChip>
            </div>
            <div className="sim-panel">
              <h4>Bilgi notu</h4>
              <p>Olgu ve karar. <strong>Arandığında</strong> gelir. Kaynaklıdır ve güncellenir.</p>
              <SimChip tone="accent">knowledge/concepts</SimChip>
            </div>
            <div className="sim-panel">
              <h4>Skill</h4>
              <p>Çok adımlı <strong>yöntem</strong>. Yalnız ilgili iş geldiğinde gövdesi okunur.</p>
              <SimChip tone="tip">SKILL.md</SimChip>
            </div>
            <div className="sim-panel" style={{ gridColumn: '1 / -1' }}>
              <p>
                Aynı 6 adımlık “Faturam’a migration ekle” akışını her hafta anlatıyorsan bu bir skill adayıdır. Resmî beş skill’e (<code>beyin</code>, <code>beyin-doktor</code>, <code>beyin-guncelle</code>, <code>beyin-kontrol</code>, <code>veri-cek</code>) kendi kuralını eklemenin yeri V3.19.0’dan beri <code>.agents/skills-local/&lt;skill-adı&gt;.md</code>. Resmî <code>SKILL.md</code>’yi düzenlersen güncelleme o dosyayı ezmemek için durur.
              </p>
            </div>
          </div>
        )}
        {player.step === 6 && (
          <div className="sim-grid sim-grid-2">
            <div className="sim-panel">
              <h4>Yanlış veya eskimiş öğrenim</h4>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem' }}>
                <li>Kaynağı aç: kural hangi dosyada?</li>
                <li>Düzelt ya da sil. Eski kararın yerine yeni durumu yaz.</li>
                <li>Bağlamda sunulan not yanlışsa: <code>beyin.py feedback &lt;not&gt; wrong --session &lt;id&gt;</code> (notu düzenlemez, sayaç tutar).</li>
                <li>Periyodik denetim: <strong>beyin-kontrol</strong> skill’i (onayın olmadan yazmaz).</li>
              </ol>
            </div>
            <div className="sim-panel">
              <h4>İsteğe bağlı: Rüya paketi</h4>
              <p>
                Oturum dökümlerini kasayla karşılaştırıp tekrar eden düzeltmeleri <em>kural adayı</em> olarak önerir. Kabul etmeden hiçbir not değişmez.
              </p>
              <SimChip tone="warning">Yalnız main dalında · V3.20.0 ZIP’inde yok</SimChip>
            </div>
          </div>
        )}
      </div>
    </SimShell>
  );
};
