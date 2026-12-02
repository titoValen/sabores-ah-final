import { Router } from "express";
import * as chefsController from "../controllers/chefs.controller.js";
import { authenticate, authorizeRoles } from "../../middlewares/auth.middleware.js";

const router = Router();
const canManageMenu = [authenticate, authorizeRoles(["admin", "superadmin"])];

router.get("/", chefsController.getChefs);
router.get("/:id/dishes", chefsController.getChefDishes);
router.get("/:id", chefsController.getChefById);
router.post("/", canManageMenu, chefsController.createChef);
router.put("/:id", canManageMenu, chefsController.updateChef);
router.delete("/:id", canManageMenu, chefsController.deleteChef);

export default router;