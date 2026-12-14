import {
    createUser,
    getAllUsers,
    getUser,
    updateUser,
    deleteUser
} from "../modules/User/user.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import express from "express";
const UserRouter = express.Router();

UserRouter.post("/signup", createUser);
UserRouter.get("/", authenticate, authorize("admin"), getAllUsers);
UserRouter.get("/me", authenticate, getUser);
UserRouter.patch("/me", authenticate, updateUser);
UserRouter.delete("/:id", authenticate, authorize("admin"), deleteUser);
export default UserRouter;
