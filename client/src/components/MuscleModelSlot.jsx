function MuscleModelSlot({ muscleGroups = [] }) {
  return (
    <div className="bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 p-6 text-center">
      <div className="text-gray-400 text-4xl mb-3">&#x1F9CD;</div>
      <h3 className="text-sm font-semibold text-gray-500 mb-2">3D Muscle Model</h3>
      {muscleGroups.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 justify-center">
          {muscleGroups.map((mg) => (
            <span
              key={mg}
              className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium"
            >
              {mg}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-gray-400">Select an exercise to see targeted muscles</p>
      )}
      <p className="text-xs text-gray-400 mt-3 italic">Track 3 integration slot</p>
    </div>
  );
}

export default MuscleModelSlot;
