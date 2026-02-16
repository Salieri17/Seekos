import { UserRole } from "@seekos/shared";

export interface AuthContext {
  id: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      auth: AuthContext;
    }
  }
}
