import { Router } from "express";
import * as usersController from "../controllers/users.controller.js";
import { authenticate, authorizeRoles } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/", usersController.register);
router.post("/login", usersController.login);
router.get("/", authenticate, authorizeRoles(["superadmin"]), usersController.getUsers);
router.get("/me", authenticate, usersController.getCurrentUser);
router.patch(
  "/:id/role",
  authenticate,
  authorizeRoles(["superadmin"]),
  usersController.assignRole,
);

export default router;
