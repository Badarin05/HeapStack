'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const C_STARTER = `#include <stdio.h>\nint main(){ printf("Hello C!\\n"); }`;

export default function PlaygroundPage(){
  const [code, setCode] = useState(C_STARTER);
  const [stdin, setStdin] = useState('');
  const [out, setOut] = useState('');
  const [err, setErr] = useState('');
  const [running, setRunning] = useState(false);

  async function run(){
    setRunning(true); setOut(''); setErr('');
    const res = await fetch('/api/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: 'c', source: code, stdin })
    });
    const data = await res.json();
    setOut(data.stdout || ''); setErr(data.stderr || ''); setRunning(false);
  }

  return (
    <div className="mx-auto max-w-6xl p-4">
      <h1 className="text-xl font-semibold mb-3">Playground / Compiler</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-neutral-800 overflow-hidden">
          <div className="px-3 py-2 text-xs bg-neutral-900 border-b border-neutral-800">main.c</div>
          <Editor height="460px" defaultLanguage="c" value={code} onChange={(v)=>setCode(v||'')} options={{ minimap:{enabled:false}, fontSize:14 }} />
          <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex gap-2">
            <button onClick={run} disabled={running} className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50">{running?'Running…':'Run'}</button>
            <textarea className="flex-1 rounded-lg bg-neutral-950 border border-neutral-800 p-2 text-sm" placeholder="stdin (optional)" rows={1} value={stdin} onChange={e=>setStdin(e.target.value)} />
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl border border-neutral-800">
            <div className="px-3 py-2 text-xs bg-neutral-900 border-b border-neutral-800">stdout</div>
            <pre className="p-3 text-sm whitespace-pre-wrap">{out || '—'}</pre>
          </div>
          <div className="rounded-2xl border border-neutral-800">
            <div className="px-3 py-2 text-xs bg-neutral-900 border-b border-neutral-800">stderr</div>
            <pre className="p-3 text-sm text-red-400 whitespace-pre-wrap">{err || '—'}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
