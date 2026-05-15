/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Send, ShieldAlert, History } from 'lucide-react';

export default function App() {
  const [metrics, setMetrics] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetch('/api/metrics/god-mode')
      .then(res => res.json())
      .then(setMetrics);
  }, []);

  const sendMessage = async () => {
    const newMessages = [...chatMessages, { role: 'user', content: input }];
    setChatMessages(newMessages);
    setInput('');
    const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
    });
    const data = await res.json();
    setChatMessages([...newMessages, { role: 'model', content: data.reply }]);
  };

  return (
    <div className="h-screen flex flex-col p-4 border-4 border-[#1e293b] overflow-hidden">
      <header className="border-b border-[#334155] pb-2 mb-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-widest text-white">Sovereign Recursion v4.0.0</h1>
        <div className="flex gap-4 text-xs font-mono">
            <button className="flex items-center gap-1 text-blue-400"><ShieldAlert size={14}/>Threats</button>
            <button className="flex items-center gap-1 text-zinc-400"><History size={14}/>Replay</button>
        </div>
      </header>

      <div className="flex-grow grid grid-cols-4 gap-4 overflow-hidden">
        <div className="col-span-3 flex flex-col gap-4">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="flex-grow border border-[#334155] p-6 bg-[#0a0a0a]"
            >
                {metrics ? (
                    <div className="grid grid-cols-1 gap-6 max-w-lg mx-auto">
                        <div className="border border-[#334155] bg-[#050505] p-6">
                            <h2 className="text-sm text-blue-400 uppercase tracking-widest mb-2 font-bold">Omega System Status</h2>
                            <p className="text-3xl font-mono text-emerald-400">{metrics.status}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="border border-[#334155] bg-[#050505] p-6">
                                <h2 className="text-sm text-blue-400 uppercase tracking-widest mb-2 font-bold">Stability Index</h2>
                                <p className="text-3xl font-mono text-white">{metrics.stability.toFixed(4)}</p>
                            </div>
                            <div className="border border-[#334155] bg-[#050505] p-6">
                                <h2 className="text-sm text-blue-400 uppercase tracking-widest mb-2 font-bold">Convergence Time</h2>
                                <p className="text-xs font-mono text-white">{new Date(metrics.timestamp).toLocaleTimeString()}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="animate-pulse text-zinc-600">Initializing Sovereign Mesh...</div>
                )}
            </motion.div>
        </div>

        <div className="col-span-1 border border-[#334155] flex flex-col bg-[#050505]">
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {chatMessages.map((m, i) => (
                    <div key={i} className={`text-xs ${m.role === 'user' ? 'text-blue-300' : 'text-emerald-300'}`}>
                        <span className="font-bold">{m.role.toUpperCase()}:</span> {m.content}
                    </div>
                ))}
            </div>
            <div className="border-t border-[#334155] p-2 flex gap-2">
                <input 
                    className="flex-grow bg-transparent border-none text-xs text-white" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Enter command..."
                />
                <button onClick={sendMessage}><Send size={16} className="text-blue-400" /></button>
            </div>
        </div>
      </div>
    </div>
  );
}
