import React, { useEffect, useState } from 'react';
import { Command, FileCode, FileText, Folder, FolderOpen, Monitor } from 'lucide-react';
import { OperatingSystem } from '../../types/academy';

interface FolderExplorerProps {
  os?: OperatingSystem;
}

interface SimFile {
  id: string;
  root: 'vault' | 'state' | 'agent';
  path: string;
  role: string;
  preview: string;
}

function getFiles(os: OperatingSystem): {
  roots: { id: 'vault' | 'state' | 'agent'; label: string }[];
  files: SimFile[];
} {
  const isMac = os === 'macos';
  const py = isMac ? 'python3' : 'py -3';

  return {
    roots: [
      {
        id: 'vault',
        label: isMac ? '~/Beynim/ (Kasa / Vault)' : 'C:\\Users\\Kullanici\\Beynim\\ (Kasa / Vault)',
      },
      {
        id: 'state',
        label: isMac
          ? 'Uygulama destek dizini (Yerel çalışma durumu)'
          : 'Uygulama veri dizini (Yerel çalışma durumu)',
      },
      {
        id: 'agent',
        label: isMac
          ? '~/.codex/ & ~/.gemini/ (Ajan Ayarları)'
          : '%USERPROFILE%\\.codex\\ & .gemini\\ (Ajan Ayarları)',
      },
    ],
    files: [
      {
        id: 'agents',
        root: 'vault',
        path: 'AGENTS.md',
        role: 'Codex’in proje başlangıcında keşfettiği talimat dosyası.',
        preview: `# İkinci Beyin Ajan Protokolü (AGENTS.md)
- Oturum başında mevcut görevleri ve ilgili knowledge/ notlarını kontrol et.
- Kaynak göstermeden geçmiş karar uydurma (kanıt zorunluluğu).
- Dosya değişikliği yaptıysan oturum sonunda receipt (makbuz) kaydet.
- Hassas anahtarları (.env, şifre, token) kesinlikle Markdown hafızasına yazma.`,
      },
      {
        id: 'beyinpy',
        root: 'vault',
        path: 'beyin.py',
        role: `AvenoxBeyin V3 ana Python motoru (Python 3.11+). Kurulum, güncelleme, doctor, web arayüzü ve arama.`,
        preview: `# Örnek ${isMac ? 'macOS' : 'Windows'} Komutları:
${py} beyin.py doctor         # Kurulum, SQLite ve köprü sağlık denetimi
${py} beyin.py update --check # Yeni kararlı sürüm kontrolü
${py} beyin.py update         # Notları koruyarak V3 güncellemesi
${py} beyin.py web ac --read-only  # Salt okunur yerel arayüz`,
      },
      {
        id: 'daily',
        root: 'vault',
        path: 'daily/v3/2026-11-24.md',
        role: 'Oturumlarda alınan kararların ve makbuzların (receipt) kronolojik günlük kaydı.',
        preview: `# 2026-11-24 — Günlük Oturum Kaydı

## [14:20] Proje: e-ticaret-api (Codex / Antigravity)
- **Karar:** PostgreSQL bağlantı havuzu için pgbouncer yerine Drizzle + Neon pooled URL seçildi.
- **Ref:** src/db/index.ts
- **Durum:** Testler geçti, migration uygulandı.`,
      },
      {
        id: 'knowledge',
        root: 'vault',
        path: isMac ? 'knowledge/concepts/macos-sandbox.md' : 'knowledge/concepts/codex-windows-sandbox.md',
        role: 'Günlüklerden damıtılmış, kalıcı ve kavramlar arası bağlantılı uzun süreli hafıza notu.',
        preview: isMac
          ? `# Codex macOS yazma alanı
- **Kaynak:** daily/v3/2026-11-24.md
- **Özet:** Başka bir projeden kasaya yazmak için etkin izinleri kontrol et.
- **Örnek:** workspace-write kullanıyorsan writable_roots ek bir kasa yolu içerebilir.`
          : `# Codex Windows Sandbox & writable_roots
- **Kaynak:** daily/v3/2026-11-24.md
- **Özet:** Başka bir projeden kasaya yazmak için etkin izinleri kontrol et.
- **Örnek:** workspace-write kullanıyorsan writable_roots ek bir kasa yolu içerebilir.`,
      },
      {
        id: 'sqlite',
        root: 'state',
        path: 'memory.sqlite3',
        role: 'V3’ün yerel arama ve çalışma durumu veritabanı. Gerçek state yolu kuruluma göre değişebilir.',
        preview: `-- Her kasa kendi çalışma durumuna bağlanır.
-- Kaynak dosyalarını taşımak için resmi çoklu cihaz rehberini kullan.
-- Çalışan veritabanını doğrudan bulut klasöründe eşitleme.`,
      },
      {
        id: 'codex-config',
        root: 'agent',
        path: isMac ? '~/.codex/config.toml' : '%USERPROFILE%\\.codex\\config.toml',
        role: 'Örnek Codex yapılandırması. writable_roots, workspace-write modundaki ek yazma köklerini listeler.',
        preview: isMac
          ? `[sandbox_workspace_write]
writable_roots = [
  "/Users/kullanici/Beynim"
]`
          : `[sandbox_workspace_write]
writable_roots = [
  "C:/Users/Kullanici/Beynim"
]`,
      },
      {
        id: 'agy-rule',
        root: 'agent',
        path: isMac
          ? '~/.gemini/config/GEMINI.md'
          : '%USERPROFILE%\\.gemini\\config\\GEMINI.md',
        role: 'İsteğe bağlı V3 köprüsünün Antigravity için işaretçi ekleyebildiği kullanıcı ayar dosyası.',
        preview: `# Antigravity örnek kasa yönlendirmesi
- Merkezi kasa: ${isMac ? '/Users/kullanici/Beynim' : 'C:/Users/Kullanici/Beynim'}
- Köprü için seçilen proje köklerini Avenox rehberinden kontrol et.`,
      },
    ],
  };
}

export const FolderExplorer: React.FC<FolderExplorerProps> = ({ os = 'windows' }) => {
  const [localOS, setLocalOS] = useState<OperatingSystem>(os);
  const [selectedId, setSelectedId] = useState<string>('agents');

  useEffect(() => {
    setLocalOS(os);
  }, [os]);

  const { roots, files } = getFiles(localOS);
  const selected = files.find((f) => f.id === selectedId) || files[0];

  return (
    <div className="glass-card" style={{ padding: 20, margin: '1.5rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FolderOpen size={19} style={{ color: 'var(--accent)' }} />
          <strong style={{ fontSize: '1.02rem' }}>
            Etkileşimli Klasör &amp; Dosya Yapısı İnceleyici ({localOS === 'macos' ? 'macOS' : 'Windows'})
          </strong>
        </div>
        <div className="os-switcher">
          <button
            type="button"
            className={`os-switcher-btn ${localOS === 'windows' ? 'active' : ''}`}
            onClick={() => setLocalOS('windows')}
          >
            <Monitor size={12} /> Win
          </button>
          <button
            type="button"
            className={`os-switcher-btn ${localOS === 'macos' ? 'active' : ''}`}
            onClick={() => setLocalOS('macos')}
          >
            <Command size={12} /> macOS
          </button>
        </div>
      </div>

      <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
        Örnek dosyalara tıklayarak kasa notlarını, çalışma veritabanını ve ajan ayarlarını incele. Örnek yollar kurulumuna göre değişebilir.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
        <div
          style={{
            padding: 12,
            borderRadius: 13,
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {roots.map((r) => (
            <div key={r.id}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  marginBottom: 5,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                <Folder size={14} style={{ flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.label}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, paddingLeft: 10 }}>
                {files
                  .filter((f) => f.root === r.id)
                  .map((file) => {
                    const active = file.id === selected.id;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => setSelectedId(file.id)}
                        style={{
                          textAlign: 'left',
                          padding: '6px 9px',
                          borderRadius: 8,
                          border: `1px solid ${active ? 'var(--accent)' : 'transparent'}`,
                          background: active ? 'var(--accent-soft)' : 'transparent',
                          color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                          fontSize: '0.79rem',
                          fontFamily: 'JetBrains Mono, monospace',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 7,
                        }}
                      >
                        {file.path.endsWith('.md') ? <FileText size={13} /> : <FileCode size={13} />}
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {file.path}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              padding: 12,
              borderRadius: 13,
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
              {selected.path}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 6 }}>
              {selected.role}
            </div>
          </div>

          <div className="code-box" style={{ margin: 0, flex: 1 }}>
            <div className="code-box-header">
              <span>Örnek İçerik Önizlemesi</span>
            </div>
            <pre style={{ fontSize: '0.8rem' }}>
              <code>{selected.preview}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
