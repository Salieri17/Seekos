import { Router } from "express";
import { requireRole } from "../middleware/role";
import {
  addComment,
  addStarRating,
  createPost,
  deletePost,
  getPost,
  listPosts,
  registerMediaPost,
  updatePost,
  validateMediaUrl
} from "../services/communityService";

export const communityRouter = Router();

communityRouter.get("/", (req, res) => {
  res.json(listPosts(req.auth.id));
});

communityRouter.post("/", requireRole("user", "admin"), (req, res) => {
  const post = createPost(req.auth.id, req.body);
  res.status(201).json(post);
});

communityRouter.post("/validate", requireRole("user", "admin"), (req, res) => {
  const { sourceUrl } = req.body;
  const result = validateMediaUrl(sourceUrl);
  if (!result.ok) {
    return res.status(400).json({ error: result.error });
  }
  res.json(result);
});

communityRouter.post("/register", requireRole("user", "admin"), (req, res) => {
  const { sourceUrl, caption } = req.body;
  try {
    const post = registerMediaPost(req.auth.id, sourceUrl, caption);
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

communityRouter.get("/:id", (req, res) => {
  const post = getPost(req.auth.id, req.params.id);
  if (!post) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(post);
});

communityRouter.put("/:id", requireRole("user", "admin"), (req, res) => {
  const post = updatePost(req.auth.id, req.params.id, req.body);
  if (!post) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json(post);
});

communityRouter.delete("/:id", requireRole("user", "admin"), (req, res) => {
  const removed = deletePost(req.auth.id, req.params.id);
  if (!removed) {
    return res.status(404).json({ error: "not_found" });
  }
  res.json({ ok: true });
});

communityRouter.post("/:id/comments", requireRole("user", "admin"), (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "invalid_comment" });
  }
  const comment = addComment(req.auth.id, req.params.id, text);
  if (!comment) {
    return res.status(404).json({ error: "not_found" });
  }
  res.status(201).json(comment);
});

communityRouter.post("/:id/ratings", requireRole("user", "admin"), (req, res) => {
  const { stars } = req.body;
  const starValue = Number(stars);
  if (!Number.isFinite(starValue) || starValue < 1 || starValue > 5) {
    return res.status(400).json({ error: "invalid_rating" });
  }
  const rating = addStarRating(req.auth.id, req.params.id, starValue);
  if (!rating) {
    return res.status(404).json({ error: "not_found" });
  }
  res.status(201).json(rating);
});
