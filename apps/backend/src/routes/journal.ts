import { Router } from "express";
import { requireRole } from "../middleware/role";
import { createEntry, deleteEntry, getEntry, listEntries, updateEntry } from "../services/journalService";

export const journalRouter = Router();

journalRouter.get("/", (req, res) => {
  res.json(listEntries(req.auth.id));
});

journalRouter.post("/", requireRole("user", "admin"), (req, res) => {
  const entry = createEntry(req.auth.id, req.body);
  res.status(201).json(entry);
});

journalRouter.get("/:id", (req, res) => {
  const entry = getEntry(req.auth.id, req.params.id);
  if (!entry) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(entry);
});

journalRouter.put("/:id", requireRole("user", "admin"), (req, res) => {
  const entry = updateEntry(req.auth.id, req.params.id, req.body);
  if (!entry) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(entry);
});

journalRouter.delete("/:id", requireRole("user", "admin"), (req, res) => {
  const removed = deleteEntry(req.auth.id, req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json({ ok: true });
});
