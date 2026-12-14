import { Router } from "express";
import { checkout, getMyOrders, getAllOrders, updateOrderStatus } from "../modules/Orders/order.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const OrderRouter = Router();

OrderRouter.post("/checkout", authenticate, authorize("user"), checkout);
OrderRouter.get("/my", authenticate, getMyOrders);
OrderRouter.get("/", authenticate, authorize("admin"), getAllOrders);
OrderRouter.patch("/:id/status", authenticate, authorize("admin"), updateOrderStatus);

export default OrderRouter;
