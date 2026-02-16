import { Request, Response, NextFunction } from "express";
import { UserRole } from "@seekos/shared";

export function requireRole(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.auth.role)) {
      return res.status(403).json({ error: "forbidden" });
    }

    next();
  };
}
