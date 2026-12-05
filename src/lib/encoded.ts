/**
 * PowerShell `-EncodedCommand` helpers for the security lab.
 * powershell.exe expects Base64 of the script's UTF-16LE bytes. Base64 is an
 * encoding, not encryption: anyone can decode it, which is what the lab teaches.
 */

const B64_RE = /^[A-Za-z0-9+/]+={0,2}$/;

export function encodePowerShell(script: string): string {
  let binary = '';
  for (let i = 0; i < script.length; i += 1) {
    const unit = script.charCodeAt(i);
    binary += String.fromCharCode(unit & 0xff, unit >> 8);
  }
  return btoa(binary);
}

export type DecodeResult = { ok: true; script: string } | { ok: false; error: string };

export function decodePowerShell(input: string): DecodeResult {
  const b64 = input.trim();
  if (!b64) return { ok: false, error: 'Boş giriş. Hook satırındaki -EncodedCommand sonrasındaki metni yapıştır.' };
  if (!B64_RE.test(b64) || b64.length % 4 !== 0) {
    return { ok: false, error: 'Geçerli bir Base64 metni değil. Yalnız A-Z, a-z, 0-9, + / ve sonda = olabilir.' };
  }
  let binary: string;
  try {
    binary = atob(b64);
  } catch {
    return { ok: false, error: 'Base64 çözülemedi.' };
  }
  if (binary.length % 2 !== 0) {
    return { ok: false, error: 'Bayt sayısı tek: bu metin UTF-16LE (PowerShell biçimi) değil.' };
  }
  let script = '';
  for (let i = 0; i < binary.length; i += 2) {
    script += String.fromCharCode(binary.charCodeAt(i) | (binary.charCodeAt(i + 1) << 8));
  }
  return { ok: true, script };
}

export function extractEncoded(command: string): string | null {
  const match = /-EncodedCommand\s+([A-Za-z0-9+/=]+)/i.exec(command);
  return match ? match[1] : null;
}

export interface ScriptFinding {
  id: string;
  label: string;
  detail: string;
}

const RULES: { id: string; re: RegExp; label: string; detail: string }[] = [
  { id: 'iex', re: /\b(iex|invoke-expression)\b/i, label: 'Metni kod olarak çalıştırma', detail: 'Invoke-Expression başka bir metni komut olarak yürütür. Beyin hook komutlarında bulunmaz.' },
  { id: 'download', re: /(downloadstring|downloadfile|invoke-webrequest|\biwr\b|invoke-restmethod|\birm\b|start-bitstransfer|net\.webclient)/i, label: 'Ağdan indirme', detail: 'Komut internetten içerik çekiyor. Beyin hook’u ağdan betik indirmez.' },
  { id: 'url', re: /https?:\/\//i, label: 'Adres içeriyor', detail: 'Komutta bir web adresi var. Neden gerektiğini kaynaktan doğrula.' },
  { id: 'policy', re: /set-executionpolicy|-executionpolicy\s+bypass/i, label: 'Çalıştırma ilkesi değişikliği', detail: 'Güvenlik ilkesini gevşetmeye çalışıyor. Beyin kurulumu bunu istemez.' },
  { id: 'delete', re: /\b(remove-item|rm\s+-r|del\s+\/s|rd\s+\/s|format-volume)\b/i, label: 'Silme komutu', detail: 'Dosya veya klasör siliyor. Hook’ta beklenmez.' },
  { id: 'nested', re: /-enc(odedcommand)?\s+[A-Za-z0-9+/=]{8,}/i, label: 'İç içe kodlanmış komut', detail: 'İçeride ikinci bir kodlanmış komut var. Onu da ayrıca çöz.' },
  { id: 'hidden', re: /-w(indowstyle)?\s+hidden/i, label: 'Gizli pencere', detail: 'Pencereyi gizliyor. Beyin hook’ları bunu kullanmaz.' },
];

export function analyzeScript(script: string): { findings: ScriptFinding[]; paths: string[] } {
  const findings = RULES.filter((r) => r.re.test(script)).map(({ id, label, detail }) => ({ id, label, detail }));
  const paths = Array.from(script.matchAll(/'([^']+\.(?:py|exe|ps1|cmd|bat))'/gi)).map((m) => m[1]);
  return { findings, paths };
}
