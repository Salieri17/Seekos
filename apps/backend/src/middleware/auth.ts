import { Request, Response, NextFunction } from "express";
import { getUserByToken } from "../storage/memoryStore";

export function attachAuthContext(req: Request, res: Response, next: NextFunction) {
  const token = req.header("x-auth-token");
  const user = token ? getUserByToken(token) : null;

  if (user) {
    req.auth = { id: user.id, role: user.role };
  } else {
    req.auth = { id: "guest", role: "guest" };
  }

  next();
}
