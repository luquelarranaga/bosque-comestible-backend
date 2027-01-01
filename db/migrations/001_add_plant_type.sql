-- Adds the type of each plant (tree, shrub or herb), used by the 3D land.
-- Existing plants keep all their data and start without a type.
ALTER TABLE plants
ADD COLUMN IF NOT EXISTS plant_type VARCHAR
CHECK (plant_type IN ('tree', 'shrub', 'herb'));
