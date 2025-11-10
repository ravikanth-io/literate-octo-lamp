import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';

export default function Home() {
  const [target, setTarget] = useState('127.0.0.1');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const runScan = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/scan?target=${encodeURIComponent(target)}`);
      const json = await res.json();
      setData(json);
    } catch (e) {
      setData({ error: String(e) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Intelligent NTT Vulnerability Scanner</h1>
      <div style={{ marginTop: 12, marginBottom: 12 }}>
        <input value={target} onChange={e => setTarget(e.target.value)} style={{ padding: 8, width: 260 }} />
        <button onClick={runScan} style={{ marginLeft: 8, padding: '8px 12px' }} disabled={loading}>
          {loading ? 'Scanning...' : 'Run Scan'}
        </button>
      </div>

      {data && (
        <div style={{ marginTop: 20 }}>
          <h2>Results</h2>
          <pre style={{ background:'#f3f4f6', padding:12, borderRadius:6 }}>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
