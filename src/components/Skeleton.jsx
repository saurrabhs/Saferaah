export function SkeletonCard() {
  return (
    <div className="glass rounded-xl p-5 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="h-3 bg-slate-700 rounded w-32" />
        <div className="w-8 h-8 bg-slate-700 rounded-lg" />
      </div>
      <div className="h-8 bg-slate-700 rounded w-20 mb-2" />
      <div className="h-3 bg-slate-700 rounded w-28" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="glass rounded-xl p-5 animate-pulse">
      <div className="h-4 bg-slate-700 rounded w-40 mb-4" />
      <div className="h-48 bg-slate-700/50 rounded-lg" />
    </div>
  );
}

export function SkeletonAlert() {
  return (
    <div className="glass rounded-xl p-4 animate-pulse">
      <div className="flex gap-3">
        <div className="w-2 h-2 rounded-full bg-slate-700 mt-1" />
        <div className="flex-1">
          <div className="h-3 bg-slate-700 rounded w-48 mb-2" />
          <div className="h-3 bg-slate-700 rounded w-36" />
        </div>
        <div className="h-5 bg-slate-700 rounded-full w-14" />
      </div>
    </div>
  );
}
