import { Router } from "express";
import { requireRole } from "../middleware/role";
import { createNewsItem, deleteNewsItem, getNewsItem, listNews, updateNewsItem } from "../services/newsService";

export const newsRouter = Router();

newsRouter.get("/", (req, res) => {
  res.json(listNews(req.auth.id));
});

newsRouter.post("/", requireRole("user", "admin"), (req, res) => {
  const item = createNewsItem(req.auth.id, req.body);
  res.status(201).json(item);
});

newsRouter.get("/:id", (req, res) => {
  const item = getNewsItem(req.auth.id, req.params.id);
  if (!item) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(item);
});

newsRouter.put("/:id", requireRole("user", "admin"), (req, res) => {
  const item = updateNewsItem(req.auth.id, req.params.id, req.body);
  if (!item) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(item);
});

newsRouter.delete("/:id", requireRole("user", "admin"), (req, res) => {
  const removed = deleteNewsItem(req.auth.id, req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json({ ok: true });
});
