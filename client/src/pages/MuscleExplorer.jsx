import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import api from "../services/api";
import { MUSCLE_INFO } from "../data/muscleInfo";
import { getGroupName, isInteractiveMesh } from "../data/muscleMapping";

function MuscleModel({ selectedMuscle, onSelectMuscle, hoveredMuscle, onHoverMuscle }) {
  const { scene } = useGLTF("/models/muscle-model.glb");

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material?.clone?.() || new THREE.MeshStandardMaterial();
        child.userData.originalColor = child.material.color?.clone?.() || new THREE.Color("#bfc7d5");
      }
    });

    return clone;
  }, [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (!child.isMesh) return;

        const rawName = child.name?.toLowerCase();
        const groupedName = getGroupName(rawName);
        const baseColor = child.userData.originalColor || new THREE.Color("#bfc7d5");

        child.material.color.copy(baseColor);

        if (!isInteractiveMesh(rawName)) return;

        if (groupedName === selectedMuscle) {
        child.material.color.set("#e5a823");
        } else if (groupedName === hoveredMuscle) {
        child.material.color.set("#60a5fa");
        }
    });
  }, [clonedScene, selectedMuscle, hoveredMuscle]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (!child.isMesh) return;

      child.castShadow = true;
      child.receiveShadow = true;
    });
  }, [clonedScene]);

  return (
    <primitive
      object={clonedScene}
      scale={1}
      onPointerOver={(e) => {
        e.stopPropagation();
        const rawName = e.object.name?.toLowerCase() || null;

        if (!isInteractiveMesh(rawName)) {
        onHoverMuscle(null);
        document.body.style.cursor = "default";
        return;
        }

        onHoverMuscle(getGroupName(rawName));
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHoverMuscle(null);
        document.body.style.cursor = "default";
      }}
      onClick={(e) => {
        e.stopPropagation();
        const rawName = e.object.name?.toLowerCase() || null;
        if (!isInteractiveMesh(rawName)) return;
        onSelectMuscle(getGroupName(rawName));
      }}
    />
  );
}

useGLTF.preload("/models/muscle-model.glb");

function MuscleExplorer() {
  const [selectedMuscle, setSelectedMuscle] = useState(null);
  const [hoveredMuscle, setHoveredMuscle] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [builder, setBuilder] = useState([]);

  useEffect(() => {
    api.get("/exercises")
      .then((res) => setExercises(res.data || []))
      .catch((err) => console.error("Failed to load exercises:", err));
  }, []);

  const selectedInfo = selectedMuscle
    ? MUSCLE_INFO[selectedMuscle] || {
        label: selectedMuscle,
        description: "No description yet.",
        beginnerTip: "Add beginner guidance for this muscle group.",
      }
    : null;

  const matchingExercises = selectedMuscle
    ? exercises.filter((ex) => ex.muscleGroups?.includes(selectedMuscle))
    : [];

  const addToBuilder = (exercise) => {
    setBuilder((prev) => {
      if (prev.find((item) => item.name === exercise.name)) return prev;
      return [...prev, exercise];
    });
  };

  const removeFromBuilder = (name) => {
    setBuilder((prev) => prev.filter((item) => item.name !== name));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Muscle Explorer</h1>
        <p className="text-gray-500 mt-1">
          Click a muscle group to learn what it does and build a beginner-friendly workout.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 card overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">3D Model</h2>
              <p className="text-sm text-gray-500">Rotate, zoom, hover, and click</p>
            </div>
            <button
              onClick={() => setSelectedMuscle(null)}
              className="btn-outline px-4 py-2 text-sm"
            >
              Clear Selection
            </button>
          </div>

          <div className="h-[600px] bg-gradient-to-b from-slate-50 to-slate-100">
            <Canvas camera={{ position: [0, 1.2, 3.2], fov: 35 }} shadows>
              <ambientLight intensity={0.9} />
              <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
              <directionalLight position={[-4, 3, 2]} intensity={0.5} />
              <Environment preset="city" />
              <OrbitControls
                enablePan={true}
                minDistance={1.2}
                maxDistance={7}
                target={[0, 0.0, 0]}
                />

              <group position={[0, -1, 0]}>
                <MuscleModel
                  selectedMuscle={selectedMuscle}
                  hoveredMuscle={hoveredMuscle}
                  onSelectMuscle={setSelectedMuscle}
                  onHoverMuscle={setHoveredMuscle}
                />
              </group>

              {!selectedMuscle && hoveredMuscle && (
                <Html position={[0, 2.2, 0]} center>
                  <div className="px-3 py-1.5 rounded-full bg-primary-800 text-white text-xs shadow">
                    {MUSCLE_INFO[hoveredMuscle]?.label || hoveredMuscle}
                  </div>
                </Html>
              )}
            </Canvas>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Selected Muscle</h2>

            {selectedInfo ? (
              <div className="space-y-3">
                <div className="inline-flex px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-sm font-semibold">
                  {selectedInfo.label}
                </div>
                <p className="text-gray-700">{selectedInfo.description}</p>
                <div className="p-3 rounded-xl bg-primary-50 border border-primary-100">
                  <p className="text-sm font-semibold text-primary-800">Beginner tip</p>
                  <p className="text-sm text-primary-700 mt-1">{selectedInfo.beginnerTip}</p>
                  {selectedInfo.note && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
                        <p className="text-sm font-semibold text-amber-800">Good to know</p>
                        <p className="text-sm text-amber-700 mt-1">{selectedInfo.note}</p>
                    </div>
                    )}
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">
                Click a muscle on the model to see details and suggested exercises.
              </p>
            )}
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Suggested Exercises</h2>

            {selectedMuscle ? (
              matchingExercises.length > 0 ? (
                <div className="space-y-3">
                  {matchingExercises.map((exercise) => (
                    <div key={exercise.name} className="border border-gray-100 rounded-xl p-3 bg-gray-50">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-gray-900">{exercise.name}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            {exercise.sets && exercise.reps && `${exercise.sets} sets x ${exercise.reps} reps`}
                            {exercise.sets && !exercise.reps && exercise.duration && `${exercise.sets} sets x ${exercise.duration}`}
                            {!exercise.sets && exercise.duration && exercise.duration}
                          </p>
                        </div>
                        <button
                          onClick={() => addToBuilder(exercise)}
                          className="btn-primary px-3 py-2 text-sm"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No exercises mapped yet for this muscle group.</p>
              )
            ) : (
              <p className="text-sm text-gray-500">Select a muscle to see matching exercises.</p>
            )}
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Workout Builder</h2>

            {builder.length > 0 ? (
              <div className="space-y-3">
                {builder.map((exercise) => (
                  <div key={exercise.name} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-white">
                    <div>
                      <p className="font-medium text-gray-900">{exercise.name}</p>
                      <p className="text-xs text-gray-500">{exercise.muscleGroups?.join(", ")}</p>
                    </div>
                    <button
                      onClick={() => removeFromBuilder(exercise.name)}
                      className="text-sm text-red-500 hover:text-red-600 font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <button className="btn-gold w-full mt-2">
                  Save Workout Later
                </button>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Add exercises from the muscle panel to start building a workout.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MuscleExplorer;