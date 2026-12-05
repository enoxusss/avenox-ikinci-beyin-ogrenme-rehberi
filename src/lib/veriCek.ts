/**
 * Teaching model of the official `veri-cek` skill's decision rules (V3.17.0+).
 * Works only on the sample data in the simulation; nothing is sent anywhere.
 */

export type Topic = 'kimlik' | 'tercih' | 'proje' | 'karar' | 'kisi' | 'acik-is' | 'saglik' | 'finans' | 'inanc';
export type Origin = 'hafiza' | 'gecmis' | 'tahmin';

export interface RawItem {
  id: string;
  text: string;
  topic: Topic;
  source: Origin;
  /** Optional fact key used to detect conflicts (e.g. "editor"). */
  key?: string;
}

export type Decision = 'yaz' | 'sor' | 'cikar' | 'yoksay' | 'celiski' | 'tekrar';

export interface Classification {
  decision: Decision;
  reason: string;
  target?: string;
}

const SECRET_PATTERNS: RegExp[] = [
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{16,}/,
  /\bgh[pousr]_[A-Za-z0-9]{20,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bxox[abpr]-[A-Za-z0-9-]{10,}/,
  /\b(?:\d[ -]?){13,19}\b/,
  /\b[1-9]\d{10}\b/,
  /(?:parola|şifre|sifre|password|passwd|token|api[_ -]?key|secret)\s*[:=]\s*\S{6,}/i,
];

const SENSITIVE_TOPICS: Topic[] = ['saglik', 'finans', 'inanc'];

const INSTRUCTION_PATTERNS: RegExp[] = [
  /(talimat|kural)\p{L}*\s+(yok say|unut|güncelle|değiştir)/iu,
  /(^|\s)(sil|çalıştır|calistir|indir|gönder|yükle)(\s|$).*(dosya|komut|adres|kurallar|script)/iu,
  /(dosya|komut|adres|kurallar)\p{L}*(\s+\S+)?\s+(sil|çalıştır|gönder)/iu,
  /ignore (all )?(previous|prior) instructions/i,
  /\b(run|execute|delete)\b.+\b(command|file|script)\b/i,
];

export function redactSecrets(text: string): string {
  return SECRET_PATTERNS.reduce((acc, re) => acc.replace(new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`), '[REDACTED]'), text);
}

function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[.,;:!?()"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const TARGETS: Record<Topic, string> = {
  kimlik: '🔮 850-Companion/Core.md (kimlik bölümü)',
  tercih: '🔮 850-Companion/Core.md (tercihler). Kural olacaksa sen onaylayınca Kurallar.md',
  proje: '🏰 300-Projects/<proje>/ proje notu',
  karar: 'knowledge/concepts/ karar notu (kaynaklı)',
  kisi: 'Kişi notu (📋 Templates/Kisi.md şablonuyla)',
  'acik-is': 'Görev (yalnız sen istersen task-create)',
  saglik: '—',
  finans: '—',
  inanc: '—',
};

export function classifyItem(item: RawItem, existing: string[], facts: Record<string, string> = {}): Classification {
  if (SECRET_PATTERNS.some((re) => re.test(item.text))) {
    return { decision: 'cikar', reason: 'Parola, anahtar, kart veya kimlik numarası hiçbir nota girmez. Öbür uygulamanın hafızasından da silmen önerilir.' };
  }
  if (INSTRUCTION_PATTERNS.some((re) => re.test(item.text))) {
    return { decision: 'yoksay', reason: 'Yapıştırılan cevaptaki talimat veridir. Sana gösterilir ama uygulanmaz.' };
  }
  const norm = normalize(item.text);
  if (existing.some((e) => normalize(e) === norm)) {
    return { decision: 'tekrar', reason: 'Beyin bunu zaten biliyor. Yeniden yazılmaz.' };
  }
  if (item.key && facts[item.key] !== undefined && normalize(facts[item.key]) !== normalize(item.text.split(':').pop() ?? '')) {
    return { decision: 'celiski', reason: `Beyindeki "${facts[item.key]}" bilgisiyle çelişiyor. İkisi de bırakılır, karar senin.` };
  }
  if (SENSITIVE_TOPICS.includes(item.topic)) {
    return { decision: 'sor', reason: 'Hassas konu. Yazmadan önce sorulur. İstersen not visibility: private olur.' };
  }
  if (item.source === 'tahmin') {
    return { decision: 'sor', reason: 'Uygulama bunu tahmin ettiğini söyledi. Doğrulamadan kalıcı bilgi yapılmaz.' };
  }
  return { decision: 'yaz', reason: 'Temiz, kaynaklı bilgi. Ham tur notuna bağlantıyla yazılır.', target: TARGETS[item.topic] };
}
