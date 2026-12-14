import Order from "../../models/orders.model.js";
import Cart from "../../models/cart.model.js";
import Product from "../../models/Products.model.js";
import { Address } from "../../models/Address.model.js";
import { User, phoneNumberRegex } from "../../models/user.model.js";
import AppError from "../../utils/AppError.util.js";
import CatchAsync from "../../utils/CatchAscync.util.js";

export const checkout = CatchAsync(async (req, res) => {
    const userId = req.user._id;
    const { addressId, phoneNumber } = req.body;

    let resolvedPhone = req.user.phoneNumber;
    if (!resolvedPhone) {
        if (!phoneNumber || !phoneNumberRegex.test(String(phoneNumber).trim())) {
            throw new AppError("A valid 11-digit phone number is required", 400);
        }
        resolvedPhone = String(phoneNumber).trim();
        await User.findByIdAndUpdate(userId, { phoneNumber: resolvedPhone });
    }

    if (!addressId) {
        throw new AppError("addressId is required", 400);
    }
    const addressDoc = await Address.findOne({ _id: addressId, user: userId, isActive: true });
    if (!addressDoc) {
        throw new AppError("Address not found", 404);
    }

    const cart = await Cart.findOne({ user: userId }).populate("products.product");
    if (!cart || cart.products.length === 0) {
        throw new AppError("Cart is empty", 400);
    }

    let totalPrice = 0;
    const orderProducts = [];
    for (const item of cart.products) {
        const prod = item.product;
        if (!prod || !prod.isActive) {
            throw new AppError("One or more products in cart are unavailable", 400);
        }
        if (prod.stock < item.quantity) {
            throw new AppError(`Insufficient stock for ${prod.title}`, 400);
        }
        totalPrice += prod.price * item.quantity;
        orderProducts.push({
            product: prod._id,
            quantity: item.quantity,
            price: prod.price
        });
    }

    for (const item of orderProducts) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    const order = await Order.create({
        user: userId,
        products: orderProducts,
        Address: addressDoc._id,
        deliveryAddress: {
            label: addressDoc.label,
            address: addressDoc.address
        },
        phoneNumber: resolvedPhone,
        totalPrice
    });

    await Cart.findOneAndUpdate({ user: userId }, { $set: { products: [] } });

    res.status(201).json({ message: "Order placed successfully", order });
});

export const getMyOrders = CatchAsync(async (req, res) => {
    const orders = await Order.find({ user: req.user._id })
        .populate("products.product", "title img slug")
        .sort({ createdAt: -1 });
    res.status(200).json({ message: "Orders fetched successfully", orders });
});

export const getAllOrders = CatchAsync(async (req, res) => {
    const orders = await Order.find()
        .populate("user", "name email phoneNumber")
        .populate("Address", "label address")
        .populate("products.product", "title img slug")
        .sort({ createdAt: -1 });
    res.status(200).json({ message: "Orders fetched successfully", orders });
});

export const updateOrderStatus = CatchAsync(async (req, res) => {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
    );
    if (!order) {
        throw new AppError("Order not found", 404);
    }
    res.status(200).json({ message: "Order status updated", order });
});
