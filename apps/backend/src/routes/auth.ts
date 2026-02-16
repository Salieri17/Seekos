import { Router } from "express";
import { login, logout, register } from "../services/authService";
import { getUserById } from "../storage/memoryStore";

export const authRouter = Router();

authRouter.post("/register", (req, res) => {
  const { email, password, displayName, role } = req.body;
  try {
    const result = register(email, password, displayName, role);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

authRouter.post("/login", (req, res) => {
  const { email, password } = req.body;
  try {
    const result = login(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ error: (error as Error).message });
  }
});

authRouter.post("/logout", (req, res) => {
  const token = req.header("x-auth-token") ?? "";
  logout(token);
  res.json({ ok: true });
});

authRouter.get("/me", (req, res) => {
  if (req.auth.role === "guest") {
    return res.json({ user: null, role: "guest" });
  }

  const user = getUserById(req.auth.id);
  res.json({ user });
});
