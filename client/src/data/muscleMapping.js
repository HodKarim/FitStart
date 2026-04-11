export const NON_INTERACTIVE_MESHES = new Set([
  "anatomy",
]);

export const MESH_TO_GROUP = {
  biceps: "biceps",
  brachialis_: "brachialis",
  calves: "calves",

  deltoidfront: "shoulders",
  deltoidrear: "shoulders",
  deltoidmedials: "shoulders",

  forearm_braichiroalis: "forearms",

  forearme_ecrb: "forearms",
  forearme_ecrl: "forearms",
  forearme_ecu: "forearms",
  forearme_ed: "forearms",
  forearme_edm: "forearms",

  forearmf_fcr: "forearms",
  forearmf_fcu: "forearms",
  forearmf_fdss: "forearms",
  forearmf_pl: "forearms",

  gluteusmaximus: "glutes",
  gluteusmedius: "glutes",

  hamstrings: "hamstrings",
  lats: "lats",

  lowerabs: "core",
  upperabs: "core",

  obliques: "obliques",
  pecs: "chest",

  quad_rf: "quadriceps",
  quad_vl: "quadriceps",
  quad_vm: "quadriceps",

  serratus: "serratus",
  trapezious: "trapezius",
  triceps: "triceps",
};

export function getGroupName(meshName) {
  if (!meshName) return null;
  const normalized = meshName.toLowerCase();
  return MESH_TO_GROUP[normalized] || normalized;
}

export function isInteractiveMesh(meshName) {
  if (!meshName) return false;
  return !NON_INTERACTIVE_MESHES.has(meshName.toLowerCase());
}