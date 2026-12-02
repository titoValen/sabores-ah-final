import bcrypt from "bcryptjs";
import { db, ObjectId } from "../config/db.js";
import { createToken } from "./token.service.js";

const USERS_COLLECTION = "usuarios";

export async function ensureUserIndexes() {
  await db.collection(USERS_COLLECTION).createIndex({ email: 1 }, { unique: true });
}

function toPublicUser(user) {
  return {
    _id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function registerUser({ name, email, password }) {
  const users = db.collection(USERS_COLLECTION);
  const user = {
    name,
    email,
    password: await bcrypt.hash(password, 10),
    role: "user",
  };

  try {
    const result = await users.insertOne(user);
    user._id = result.insertedId;
  } catch (error) {
    if (error.code === 11000) {
      const conflict = new Error("Ya existe una cuenta con ese email");
      conflict.statusCode = 409;
      throw conflict;
    }
    throw error;
  }

  return { user: toPublicUser(user), token: createToken(user) };
}

export async function loginUser({ email, password }) {
  const user = await db.collection(USERS_COLLECTION).findOne({ email });
  const passwordMatches = user && await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    const error = new Error("Email o contraseña incorrectos");
    error.statusCode = 401;
    throw error;
  }

  return { user: toPublicUser(user), token: createToken(user) };
}

export async function getUsers() {
  const users = db.collection(USERS_COLLECTION);
  const records = await users.find({}, { projection: { password: 0 } }).toArray();
  return records.map(toPublicUser);
}

export async function getUserById(id) {
  if (!ObjectId.isValid(id)) {
    const error = new Error("ID de usuario inválido");
    error.statusCode = 400;
    throw error;
  }

  const user = await db.collection(USERS_COLLECTION).findOne(
    { _id: new ObjectId(id) },
    { projection: { password: 0 } },
  );
  if (!user) {
    const error = new Error("Usuario no encontrado");
    error.statusCode = 404;
    throw error;
  }
  return toPublicUser(user);
}

export async function assignUserRole(id, role) {
  if (!ObjectId.isValid(id)) {
    const error = new Error("ID de usuario inválido");
    error.statusCode = 400;
    throw error;
  }

  const users = db.collection(USERS_COLLECTION);
  const userId = new ObjectId(id);
  const result = await users.updateOne({ _id: userId }, { $set: { role } });

  if (result.matchedCount === 0) {
    const error = new Error("Usuario no encontrado");
    error.statusCode = 404;
    throw error;
  }

  const user = await users.findOne({ _id: userId });
  return toPublicUser(user);
}
