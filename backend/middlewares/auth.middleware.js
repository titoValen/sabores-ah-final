import { validateToken as verifyToken } from "../services/token.service.js";

export function authenticate(req, res, next) {
  const authorization = req.headers.authorization;
  const [scheme, token, ...extra] = authorization?.split(" ") ?? [];

  if (scheme?.toLowerCase() !== "bearer" || !token || extra.length > 0) {
    return res.status(401).json({ message: "Se requiere un token Bearer válido" });
  }

  try {
    req.auth = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ message: "Token inválido o expirado" });
  }
}

export function authorizeRoles(roles) {
  return (req, res, next) => {
    if (!roles.includes(req.auth?.role)) {
      return res.status(403).json({ message: "No tenés permisos para realizar esta acción" });
    }

    next();
  };
}
