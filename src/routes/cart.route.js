import { Router } from "express";
import { addProductToCart,clearCart,  getCart, removeProductFromCart,  synchronizeCart, updateCartQuantity} from "../modules/Carts/cart.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";

const CartRouter = Router();
CartRouter.use(authenticate);
CartRouter.get("/", getCart);
CartRouter.post("/items", addProductToCart);
CartRouter.patch("/items/:productId", updateCartQuantity);
CartRouter.delete("/items/:productId", removeProductFromCart);
CartRouter.delete("/", clearCart);
CartRouter.post("/sync", synchronizeCart);

export default CartRouter;
