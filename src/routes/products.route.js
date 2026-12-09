import { createProduct,getAllProducts,getProductBySlug,updateProduct ,deleteProduct} from "../modules/Products/product.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import {upload} from "../middlewares/upload.middleware.js";
import express from "express";
const ProductRouter = express.Router();

ProductRouter.post("/", authenticate, authorize("admin"), upload("products").single("images"), createProduct);
ProductRouter.get("/", getAllProducts);
ProductRouter.get("/:slug", getProductBySlug);
ProductRouter.patch("/:id", authenticate, authorize("admin"), upload("products").single("images"), updateProduct);
ProductRouter.delete("/:id", authenticate, authorize("admin"), deleteProduct);
export default ProductRouter;