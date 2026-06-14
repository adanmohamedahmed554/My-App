import { FormEvent, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const LoginScreen = () => {
  const { handleLogin } = useAppContext();
  const [name, setName] = useState('Jordan');
  const [email, setEmail] = useState('jordan@example.com');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleLogin(name, email);
  };

  return (
    <div className="mx-auto w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glass backdrop-blur-xl">
      <div className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/90">Welcome to HeartSync</p>
        <h2 className="text-3xl font-semibold text-slate-100">Sign in for a seamless match experience</h2>
        <p className="mx-auto max-w-xl text-slate-400">Create a session to start exploring profiles, enjoy swipe interactions, and open instant chat threads.</p>
      </div>
      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <label className="block text-sm font-medium text-slate-200">
          Display name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20"
            placeholder="Type your name"
          />
        </label>
        <label className="block text-sm font-medium text-slate-200">
          Email address
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20"
            placeholder="name@example.com"
            type="email"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-3xl bg-fuchsia-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-fuchsia-400"
        >
          Start swiping
        </button>
      </form>
    </div>
  );
};

export default LoginScreen;
