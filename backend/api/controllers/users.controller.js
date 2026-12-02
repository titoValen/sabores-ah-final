import {
  assignRoleSchema,
  loginUserSchema,
  registerUserSchema,
} from "../../schemas/users.schema.js";
import * as usersService from "../../services/users.service.js";

function sendValidationError(res, error) {
  return res.status(400).json({
    message: error.issues.map((issue) => issue.message).join(". "),
  });
}

function sendServiceError(res, error) {
  const statusCode = error.statusCode || 500;
  if (statusCode === 500) {
    console.error("Error en el servicio de usuarios:", error);
  }
  return res.status(statusCode).json({
    message: statusCode === 500 ? "Error interno del servidor" : error.message,
  });
}

export async function register(req, res) {
  const parsed = registerUserSchema.safeParse(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.error);

  try {
    const result = await usersService.registerUser(parsed.data);
    res.status(201).json(result);
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function login(req, res) {
  const parsed = loginUserSchema.safeParse(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.error);

  try {
    const result = await usersService.loginUser(parsed.data);
    res.json(result);
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function getUsers(req, res) {
  try {
    const users = await usersService.getUsers();
    res.json({ users });
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function getCurrentUser(req, res) {
  try {
    const user = await usersService.getUserById(req.auth.sub);
    res.json({ user });
  } catch (error) {
    sendServiceError(res, error);
  }
}

export async function assignRole(req, res) {
  const parsed = assignRoleSchema.safeParse(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.error);

  if (req.params.id === req.auth.sub) {
    return res.status(403).json({
      message: "Un superadmin no puede cambiar su propio rol",
    });
  }

  try {
    const user = await usersService.assignUserRole(req.params.id, parsed.data.role);
    res.json({ user });
  } catch (error) {
    sendServiceError(res, error);
  }
}
