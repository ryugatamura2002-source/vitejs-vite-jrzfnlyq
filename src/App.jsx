import React, { useState, useEffect } from 'react';

// アイコン
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);

export default function App() {
  const [script, setScript] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(''); // 本来は環境変数だが、一旦入力式にして安全性を確保

  useEffect(() => {
    const charCount = script.replace(/\s/g, '').length;
    setSeconds(Math.ceil(charCount / 6)); 
  }, [script]);

  const improveHook = async () => {
    if (!apiKey) {
      alert('APIキーを入力してください（設定から保存可能にできます）');
      return;
    }
    if (!script) return;

    setLoading(true);
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: `以下の動画台本の「冒頭3秒（フック）」を、視聴者が思わず指を止めてしまうようなインパクトのある3つのパターンに書き換えてください。出力は改善案のみ、簡潔にお願いします。\n\n台本:\n${script}` }]
          }]
        })
      });
      const data = await response.json();
      const aiResult = data.candidates[0].content.parts[0].text;
      setScript(`【AIからの提案】\n${aiResult}\n\n---\n【元の台本】\n${script}`);
    } catch (error) {
      alert('エラーが発生しました。APIキーを確認してください。');
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusColor = seconds > 60 ? '#ef4444' : seconds > 50 ? '#f59e0b' : '#22c55e';

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#fff' }}>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', margin: 0, fontSize: '1.25rem' }}>
            <ZapIcon /> ショート動画台本エディタ (AI搭載版)
          </h1>
          <div style={{ marginTop: '10px' }}>
            <input 
              type="password" 
              placeholder="Gemini APIキーを入力" 
              style={{ fontSize: '12px', width: '100%', padding: '5px', border: '1px solid #ddd', borderRadius: '4px' }}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
        </div>
        
        <div style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#334155' }}>台本入力</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold', color: statusColor }}>
              <ClockIcon /> {seconds}s / 60s
            </div>
          </div>

          <textarea 
            placeholder="ここに台本を入力..."
            style={{ width: '100%', minHeight: '300px', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', lineHeight: '1.6', boxSizing: 'border-box' }}
            value={script}
            onChange={(e) => setScript(e.target.value)}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '20px' }}>
            <button 
              style={{ padding: '10px', backgroundColor: loading ? '#ccc' : '#fef3c7', border: '1px solid #fbbf24', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: 'bold', color: '#92400e' }}
              onClick={improveHook}
              disabled={loading}
            >
              <ZapIcon /> {loading ? '解析中...' : '冒頭3秒を強化'}
            </button>
            <button 
              style={{ padding: '10px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              onClick={copyToClipboard}
            >
              {copied ? 'コピー完了！' : '台本をコピー'}
            </button>
          </div>
        </div>
      </div>
      {/* 収益化ポイントの設置 */}
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#eef2ff', borderRadius: '8px', border: '1px dashed #4f46e5', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: '#4f46e5', margin: 0 }}>
          <b>[PMおすすめ]</b> 動画編集をAIで自動化するなら 
          <a href="https://vrew.voyagerx.com/ja/" target="_blank" style={{ textDecoration: 'underline', marginLeft: '5px', fontWeight: 'bold' }}>Vrew (無料)</a>
        </p>
      </div>
    </div>
  );
}