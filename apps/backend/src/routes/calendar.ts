import { Router } from "express";
import { requireRole } from "../middleware/role";
import { createEvent, deleteEvent, getEvent, listEvents, updateEvent } from "../services/calendarService";

export const calendarRouter = Router();

calendarRouter.get("/", (req, res) => {
  res.json(listEvents(req.auth.id));
});

calendarRouter.post("/", requireRole("user", "admin"), (req, res) => {
  const event = createEvent(req.auth.id, req.body);
  res.status(201).json(event);
});

calendarRouter.get("/:id", (req, res) => {
  const event = getEvent(req.auth.id, req.params.id);
  if (!event) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(event);
});

calendarRouter.put("/:id", requireRole("user", "admin"), (req, res) => {
  const event = updateEvent(req.auth.id, req.params.id, req.body);
  if (!event) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(event);
});

calendarRouter.delete("/:id", requireRole("user", "admin"), (req, res) => {
  const removed = deleteEvent(req.auth.id, req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json({ ok: true });
});
