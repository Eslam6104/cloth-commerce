import {
    createUser,
    getAllUsers,
    getUser,
    updateUser,
    deleteUser
} from "../modules/User/user.controller.js";
import express from "express";
const UserRouter = express.Router();

UserRouter.post("/", createUser);
UserRouter.get("/", getAllUsers);
UserRouter.get("/:id", getUser);
UserRouter.put("/:id", updateUser);
UserRouter.delete("/:id", deleteUser);
export default UserRouter;