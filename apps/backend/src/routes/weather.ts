import { Router } from "express";
import { requireRole } from "../middleware/role";
import { calculateVisibilityIndex, createSnapshot, listSnapshots } from "../services/weatherService";

export const weatherRouter = Router();

weatherRouter.get("/", (req, res) => {
  res.json(listSnapshots(req.auth.id));
});

weatherRouter.post("/visibility", requireRole("user", "admin"), (req, res) => {
  const { locationName, lat, lon } = req.body;
  const visibilityIndex = calculateVisibilityIndex(lat, lon);
  const snapshot = createSnapshot(req.auth.id, {
    locationName,
    lat,
    lon,
    visibilityIndex,
    createdAt: new Date().toISOString()
  });
  res.status(201).json(snapshot);
});
