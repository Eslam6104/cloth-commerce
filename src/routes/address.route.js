import { Router } from "express";
import { CreateAddress, GetAddresses, updateAddress, deleteAddress } from "../modules/Addresses/Address.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";

const AddressRouter = Router();

AddressRouter.use(authenticate);
AddressRouter.get("/", GetAddresses);
AddressRouter.post("/", CreateAddress);
AddressRouter.patch("/:id", updateAddress);
AddressRouter.delete("/:id", deleteAddress);

export default AddressRouter;
