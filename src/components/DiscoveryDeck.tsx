import { useAppContext } from '../context/AppContext';
import { FaCheckCircle, FaTimesCircle, FaBolt } from 'react-icons/fa';

const DiscoveryDeck = () => {
  const { profiles, handleSwipe } = useAppContext();
  const current = profiles[0];

  return (
    <section className="space-y-5 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glass backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300/90">Discover</p>
          <h3 className="text-2xl font-semibold text-slate-100">Today's suggestion</h3>
        </div>
        <span className="rounded-3xl bg-fuchsia-500/15 px-4 py-2 text-sm text-fuchsia-300">Swipe powered</span>
      </div>

      {current ? (
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-950/80 shadow-xl">
            <img src={current.avatar} alt={current.name} className="h-[420px] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h4 className="text-3xl font-bold text-white">{current.name}, {current.age}</h4>
                  <p className="text-sm text-slate-300">{current.location}</p>
                </div>
                <span className="rounded-full bg-fuchsia-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-fuchsia-200">Recommended</span>
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.4fr_0.8fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-300">
              <h5 className="mb-3 text-lg font-semibold text-slate-100">About {current.name}</h5>
              <p className="leading-7">{current.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {current.hobbies.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-300">
              <div className="rounded-3xl bg-slate-900/90 p-4 text-sm">
                <p className="font-semibold text-slate-100">Match insights</p>
                <p className="mt-2 text-slate-400">Swipe right for a curated match note, or left to continue exploring.</p>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-slate-900/90 p-4">
                <FaBolt className="h-6 w-6 text-fuchsia-300" />
                <p className="text-sm leading-6">Fast recommendations and smooth gesture-friendly UI ready for mobile interactions.</p>
              </div>
              <div className="grid gap-3">
                <button
                  onClick={() => handleSwipe('pass')}
                  className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
                >
                  <FaTimesCircle className="h-4 w-4 text-rose-400" /> Pass
                </button>
                <button
                  onClick={() => handleSwipe('like')}
                  className="inline-flex items-center justify-center gap-2 rounded-3xl bg-fuchsia-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-fuchsia-400"
                >
                  <FaCheckCircle className="h-4 w-4 text-slate-950" /> Like
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-white/20 bg-slate-950/80 p-14 text-center text-slate-300">
          <p className="text-lg font-semibold text-slate-100">No more profiles in the deck.</p>
          <p className="mt-2 text-sm text-slate-400">Come back later for fresh matches and new encounters.</p>
        </div>
      )}
    </section>
  );
};

export default DiscoveryDeck;
