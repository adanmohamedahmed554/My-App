import { FormEvent, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ChatPanel = () => {
  const { activeMatch, chatHistory, sendMessage } = useAppContext();
  const [draft, setDraft] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    sendMessage(draft.trim());
    setDraft('');
  };

  return (
    <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300/90">Chat</p>
          <h3 className="text-2xl font-semibold text-slate-100">Instant conversation</h3>
        </div>
        <span className="rounded-full bg-slate-950/80 px-4 py-2 text-sm text-slate-300">Realtime preview</span>
      </div>

      {activeMatch ? (
        <div className="mt-6 space-y-5">
          <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-300">
            <div className="flex items-center gap-3 pb-4">
              <div className="h-12 w-12 overflow-hidden rounded-3xl bg-slate-800">
                <img src={activeMatch.avatar} alt={activeMatch.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">{activeMatch.name}</p>
                <p className="text-sm text-slate-400">Active match</p>
              </div>
            </div>
            <div className="space-y-3 text-sm leading-6">
              {chatHistory.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-3xl p-3 ${message.sender === 'you' ? 'bg-fuchsia-500/10 text-slate-100 self-end' : 'bg-slate-950/80 text-slate-300'}`}
                >
                  <p>{message.content}</p>
                  <span className="mt-2 block text-[11px] uppercase tracking-[0.24em] text-slate-500">{message.time}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-3">
            <label className="block text-sm font-medium text-slate-200">Send a message</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message to your match"
                className="flex-1 rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20"
              />
              <button type="submit" className="rounded-3xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-fuchsia-400">
                Send
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-white/20 bg-slate-950/80 p-10 text-center text-slate-300">
          <p className="text-lg font-semibold text-slate-100">No active match yet.</p>
          <p className="mt-2 text-sm text-slate-400">Like a profile to unlock instant chat capabilities.</p>
        </div>
      )}
    </section>
  );
};

export default ChatPanel;
