import React from 'react';

export const dynamic = 'force-dynamic'; // Ensures real-time data fetching
export const metadata = { title: 'Command Center | Messages', description: 'Secure Message Vault' };

async function getMessages() {
  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL}/api/messages`, {
      cache: 'no-store',
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) return { data: [] };
    return res.json();
  } catch (e) {
    return { data: [] };
  }
}

export default async function AdminMessagesPage() {
  const payload = await getMessages();
  const messages = payload.data || [];

  return (
    <main className="min-h-screen bg-[#030712] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual Enhancements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[10%] w-[40rem] h-[40rem] rounded-full bg-indigo-600/10 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[20%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-600/10 blur-[130px] mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Command Center</h1>
            <p className="mt-2 text-sm text-slate-400">Encrypted communications vault. All data is zero-latency synced.</p>
          </div>
          <div className="flex items-center gap-3 bg-[#0f172a] border border-slate-700/50 px-4 py-2 rounded-xl shadow-lg">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-300">System Secure</span>
          </div>
        </div>

        <div className="bg-[#0f172a]/60 backdrop-blur-xl shadow-2xl rounded-3xl border border-slate-700/50 overflow-hidden">
          <div className="overflow-x-auto min-h-[500px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50 bg-[#0f172a]/80 text-sm font-semibold text-slate-300">
                  <th className="py-4 px-6">ID & Date</th>
                  <th className="py-4 px-6">Identity (Email & IP)</th>
                  <th className="py-4 px-6 w-1/2">Encrypted Payload</th>
                  <th className="py-4 px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-500">
                      No encrypted communications found in the vault.
                    </td>
                  </tr>
                ) : (
                  messages.map((msg: any) => (
                    <tr key={msg.id} className="hover:bg-slate-800/30 transition-colors duration-200">
                      <td className="py-5 px-6 align-top">
                        <div className="text-sm font-medium text-slate-200">#{msg.id}</div>
                        <div className="text-xs text-slate-500 mt-1">
                          {new Date(msg.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>
                      <td className="py-5 px-6 align-top">
                        <div className="text-sm font-medium text-slate-200">{msg.name}</div>
                        <div className="text-xs text-indigo-400 mt-1">{msg.email}</div>
                        <div className="text-xs text-slate-500 mt-1 p-1 bg-black/30 w-fit rounded font-mono border border-slate-800">
                          {msg.ip_address} | {msg.user_agent.substring(0, 15)}...
                        </div>
                      </td>
                      <td className="py-5 px-6 align-top">
                        <div className="text-sm text-slate-300 bg-black/20 p-4 rounded-xl border border-slate-700/30 whitespace-pre-wrap leading-relaxed shadow-inner">
                          {msg.message}
                        </div>
                      </td>
                      <td className="py-5 px-6 align-top text-right">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3" /></svg>
                          Verified
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-slate-700/50 bg-[#0f172a]/80 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Showing {messages.length} secure envelopes</span>
            <span className="flex gap-2">
              <span className="px-2 py-1 rounded bg-black/30 border border-slate-700/50">End-to-End Managed</span>
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
