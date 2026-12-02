import { Router } from "express";
import * as dishesController from "../controllers/dishes.controller.js";
import { authenticate, authorizeRoles } from "../../middlewares/auth.middleware.js";

const router = Router();
const canManageMenu = [authenticate, authorizeRoles(["admin", "superadmin"])];

router.get("/", dishesController.getDishes);
router.get("/:id", dishesController.getDishById);
router.post("/", canManageMenu, dishesController.createDish);
router.put("/:id", canManageMenu, dishesController.updateDish);
router.delete("/:id", canManageMenu, dishesController.deleteDish);

export default router;