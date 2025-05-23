// frontend/src/App.js
import React, { useState, useEffect } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:8080/hello')
      .then(res => {
        if (!res.ok) throw new Error('HTTP status ' + res.status);
        return res.text();
      })
      .then(text => setMsg(text))
      .catch(err => setMsg('Error: ' + err.message));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>バックエンド疎通チェック</h1>
      <p>レスポンス: <strong>{msg}</strong></p>
    </div>
  );
}

export default App;
