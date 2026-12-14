import { Router} from 'express';
import {
    createCategory,
    getAllCategories,
    getCategoriesWithChildren,
    getCategoryBySlug,
    updateCategory,
    deleteCategory,
} from "../modules/Categories/categories.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import {upload} from "../middlewares/upload.middleware.js";
const CategoryRouter = Router();
CategoryRouter.get("/", getAllCategories);
CategoryRouter.get("/tree", getCategoriesWithChildren);
CategoryRouter.get("/:slug", getCategoryBySlug);
CategoryRouter.post(
    "/",
    authenticate,
    authorize("admin"),
    upload("categories").single("img"),
    createCategory
);
CategoryRouter.patch(
    "/:id",
    authenticate,
    authorize("admin"),
    upload("categories").single("img"),
    updateCategory
);
CategoryRouter.delete("/:id", authenticate, authorize("admin"), deleteCategory);
export default CategoryRouter;


