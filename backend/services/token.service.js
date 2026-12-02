import jwt from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Falta configurar JWT_SECRET");
  }
  return secret;
}

export function createToken(user) {
  return jwt.sign(
    { role: user.role },
    getSecret(),
    { subject: String(user._id), expiresIn: "2h" },
  );
}

export function validateToken(token) {
  return jwt.verify(token, getSecret());
}
