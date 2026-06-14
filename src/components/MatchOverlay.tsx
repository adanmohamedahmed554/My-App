import { useAppContext } from '../context/AppContext';

const MatchOverlay = () => {
  const { activeMatch } = useAppContext();

  if (!activeMatch) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 mx-auto mb-6 flex max-w-3xl justify-center px-4">
      <div className="w-full rounded-[2rem] border border-fuchsia-400/20 bg-fuchsia-500/10 p-5 text-sm text-fuchsia-100 shadow-glass backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-100">New match alert</p>
            <p className="text-slate-300">You matched with {activeMatch.name}. Send a message and start the conversation.</p>
          </div>
          <div className="rounded-full bg-fuchsia-500 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-950">
            MATCHED
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchOverlay;
