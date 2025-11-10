import React from 'react';

export default function Dashboard({ data }) {
  if (!data) return null;
  return (
    <div style={{ marginTop: 20 }}>
      <h2>Scan Dashboard</h2>
      <pre style={{ background:'#fff', padding:12 }}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
