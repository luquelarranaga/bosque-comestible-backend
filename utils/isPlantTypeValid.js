const PLANT_TYPES = ["tree", "shrub", "herb"];

// A plant without a type is allowed: older plants don't have one.
function isPlantTypeValid(plantType) {
  if (plantType === undefined || plantType === null) return true;
  return PLANT_TYPES.includes(plantType);
}

module.exports = isPlantTypeValid;
