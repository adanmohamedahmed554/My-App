import { useAppContext } from './context/AppContext';
import LoginScreen from './components/LoginScreen';
import DiscoveryDeck from './components/DiscoveryDeck';
import ChatPanel from './components/ChatPanel';
import MatchOverlay from './components/MatchOverlay';

const App = () => {
  const { user, activeMatch } = useAppContext();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-fuchsia-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-glass backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-fuchsia-300/90">HeartSync</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Discover your next connection</h1>
          </div>
          <div className="space-y-1 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300 shadow-inner sm:text-right">
            <p>Live matching experience</p>
            <p className="text-slate-100">Swipe, connect, and message instantly.</p>
          </div>
        </header>

        {!user ? (
          <LoginScreen />
        ) : (
          <main className="grid flex-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
            <section className="space-y-6">
              <DiscoveryDeck />
              <ChatPanel />
            </section>
            <aside className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-semibold text-slate-100">Your profile</h2>
              <p className="mt-3 text-slate-300">Welcome back, {user.name}. Your activity status and match suggestions appear here.</p>
              <div className="mt-6 space-y-4 rounded-3xl bg-slate-950/80 p-4 text-slate-300">
                <div className="flex items-center justify-between rounded-3xl bg-fuchsia-950/50 px-4 py-4">
                  <span className="text-sm uppercase tracking-[0.2em] text-fuchsia-300">Matches</span>
                  <span className="text-lg font-semibold text-slate-50">{activeMatch ? 'Live' : 'Waiting'}</span>
                </div>
                <div className="space-y-2 text-sm">
                  <p>Discover fresh profiles in the deck.</p>
                  <p>Keep your profile active for faster matches.</p>
                </div>
              </div>
            </aside>
          </main>
        )}
      </div>
      <MatchOverlay />
    </div>
  );
};

export default App;
