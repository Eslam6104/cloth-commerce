import { createProduct,getAllProducts,getProduct,updateProduct ,deleteProduct} from "../modules/Products/product.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import {upload} from "../middlewares/upload.middleware.js";
import express from "express";
const ProductRouter = express.Router();

ProductRouter.post("/", authenticate, upload("products").single("images"), authorize(["admin"]), createProduct);
ProductRouter.get("/", getAllProducts);
ProductRouter.get("/:id", getProduct);
ProductRouter.patch("/:id", authenticate, upload("products").single("images"), authorize(["admin"]), updateProduct);
ProductRouter.delete("/:id", authenticate, authorize(["admin"]), deleteProduct);
export default ProductRouter;