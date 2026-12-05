import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types/academy';

interface QuizSectionProps {
  moduleId: string;
  moduleTitle: string;
  questions: QuizQuestion[];
  savedScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  moduleTitle,
  questions,
  savedScore,
  onComplete,
}) => {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions.length) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(correctCount, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section
      className="glass-card"
      style={{ padding: 22, marginTop: 36, borderColor: 'var(--accent-2-line)' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HelpCircle size={20} style={{ color: 'var(--accent-purple)' }} />
          <div>
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>
              İsteğe Bağlı Bilgi Testi — {moduleTitle}
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {questions.length} soru • Anladıklarını pekiştir (zorunlu değil)
              {savedScore ? ` • Son skor: ${savedScore.score}/${savedScore.total}` : ''}
            </p>
          </div>
        </div>
        <button type="button" className="btn" onClick={() => setOpen((o) => !o)}>
          {open ? 'Testi Gizle' : 'Testi Başlat'}
        </button>
      </div>

      {open && (
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {questions.map((q, idx) => {
            const selected = answers[q.id];
            return (
              <div
                key={q.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 10, fontSize: '0.96rem' }}>
                  {idx + 1}. {q.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    let borderColor = 'var(--glass-border)';
                    let bg = 'transparent';
                    if (submitted) {
                      if (isCorrect) {
                        borderColor = 'var(--success)';
                        bg = 'var(--success-soft)';
                      } else if (isSelected && !isCorrect) {
                        borderColor = 'var(--danger)';
                        bg = 'var(--danger-soft)';
                      }
                    } else if (isSelected) {
                      borderColor = 'var(--accent)';
                      bg = 'var(--accent-soft)';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        style={{
                          textAlign: 'left',
                          padding: '10px 13px',
                          borderRadius: 10,
                          border: `1px solid ${borderColor}`,
                          background: bg,
                          color: 'var(--text-primary)',
                          cursor: submitted ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          fontFamily: 'inherit',
                          fontSize: '0.9rem',
                        }}
                      >
                        <span>{opt}</span>
                        {submitted && isCorrect && (
                          <CheckCircle2 size={17} style={{ color: 'var(--success)', flexShrink: 0 }} />
                        )}
                        {submitted && isSelected && !isCorrect && (
                          <XCircle size={17} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                        )}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div
                    style={{
                      marginTop: 10,
                      padding: '10px 12px',
                      borderRadius: 9,
                      background: 'var(--glass-bg-subtle)',
                      fontSize: '0.86rem',
                      color: 'var(--text-secondary)',
                      borderLeft: '3px solid var(--accent)',
                    }}
                  >
                    <strong>Açıklama:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            {!submitted ? (
              <button
                type="button"
                className="btn btn-primary"
                disabled={answeredCount < questions.length}
                style={{ opacity: answeredCount < questions.length ? 0.55 : 1 }}
                onClick={handleSubmit}
              >
                Cevapları Kontrol Et ({answeredCount}/{questions.length})
              </button>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 650 }}>
                  <Award size={20} style={{ color: 'var(--success)' }} />
                  <span>
                    Skorun: {correctCount} / {questions.length} (
                    {Math.round((correctCount / questions.length) * 100)}%)
                  </span>
                </div>
                <button type="button" className="btn" onClick={handleReset}>
                  <RotateCcw size={15} />
                  Tekrar Çöz
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
