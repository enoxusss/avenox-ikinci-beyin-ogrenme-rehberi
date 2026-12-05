import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { CodeBlockData } from '../types/academy';

interface CodeBlockProps {
  data: CodeBlockData;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = data.code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="code-box">
      <div className="code-box-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Terminal size={14} />
          <span>{data.filename ? `${data.filename} (${data.language})` : data.language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="btn code-box-copy"
          data-copied={copied ? '' : undefined}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Kopyalandı' : 'Kopyala'}
        </button>
      </div>
      <pre>
        <code>{data.code}</code>
      </pre>
      {data.explanation && <div className="code-box-note">{data.explanation}</div>}
    </div>
  );
};
