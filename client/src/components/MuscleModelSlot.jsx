function MuscleModelSlot({ muscleGroups = [] }) {
  return (
    <div className="card p-6 border-2 border-dashed border-primary-200 bg-gradient-to-br from-primary-50/50 to-gold-50/30">
      <div className="text-center">
        <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <svg className="w-7 h-7 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
        <h3 className="text-sm font-bold text-primary-800 mb-1">3D Muscle Model</h3>
        {muscleGroups.length > 0 ? (
          <>
            <p className="text-xs text-gray-500 mb-3">Targeted muscle groups</p>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {muscleGroups.map((mg) => (
                <span key={mg} className="px-3 py-1 bg-primary-500 text-white rounded-full text-xs font-semibold shadow-sm">
                  {mg}
                </span>
              ))}
            </div>
          </>
        ) : (
          <p className="text-xs text-gray-400">Select an exercise to see targeted muscles</p>
        )}
        <div className="mt-4 pt-3 border-t border-primary-100">
          <p className="text-xs text-primary-400 font-medium">Track 3 &middot; Hodo's Module</p>
        </div>
      </div>
    </div>
  );
}

export default MuscleModelSlot;
