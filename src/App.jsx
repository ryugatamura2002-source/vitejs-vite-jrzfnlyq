import React, { useState, useEffect } from 'react';

// アイコンをsvgで直接定義（インポートエラー回避）
const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const ZapIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export default function App() {
  const [script, setScript] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const charCount = script.replace(/\s/g, '').length;
    setSeconds(Math.ceil(charCount / 6));
  }, [script]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusColor =
    seconds > 60 ? '#ef4444' : seconds > 50 ? '#f59e0b' : '#22c55e';

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '600px',
        margin: '0 auto',
        fontFamily: 'sans-serif',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          overflow: 'hidden',
          border: '1px solid #e2e8f0',
        }}
      >
        <div
          style={{
            padding: '20px',
            borderBottom: '1px solid #e2e8f0',
            backgroundColor: '#fff',
          }}
        >
          <h1
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#4f46e5',
              margin: 0,
              fontSize: '1.25rem',
            }}
          >
            <ZapIcon /> ショート動画台本エディタ
          </h1>
          <p
            style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}
          >
            冒頭3秒で心を掴み、60秒以内で完結させる
          </p>
        </div>

        <div style={{ padding: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
            }}
          >
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: 'bold',
                color: '#334155',
              }}
            >
              台本入力
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 'bold',
                color: statusColor,
              }}
            >
              <ClockIcon /> {seconds}s / 60s
            </div>
          </div>

          <textarea
            placeholder="例：【衝撃】実はAIを使って月100万稼ぐ方法は..."
            style={{
              width: '100%',
              minHeight: '300px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '1rem',
              lineHeight: '1.6',
              boxSizing: 'border-box',
            }}
            value={script}
            onChange={(e) => setScript(e.target.value)}
          />

          {seconds > 60 && (
            <div
              style={{
                marginTop: '12px',
                padding: '12px',
                backgroundColor: '#fef2f2',
                color: '#b91c1c',
                borderRadius: '6px',
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              ⚠️ 60秒を超えています！削りましょう。
            </div>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginTop: '20px',
            }}
          >
            <button
              style={{
                padding: '10px',
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
              onClick={() =>
                alert('Gemini連携機能は次のアップデートで実装予定！')
              }
            >
              <ZapIcon /> 冒頭3秒を強化
            </button>
            <button
              style={{
                padding: '10px',
                backgroundColor: '#4f46e5',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
              onClick={copyToClipboard}
            >
              {copied ? 'コピー完了！' : '台本をコピー'}
            </button>
          </div>
        </div>
      </div>
      <p
        style={{
          textAlign: 'center',
          color: '#94a3b8',
          fontSize: '0.875rem',
          marginTop: '20px',
        }}
      >
        PMアドバイス: 最初の1文に全力を注ぎましょう。
      </p>
    </div>
  );
}
