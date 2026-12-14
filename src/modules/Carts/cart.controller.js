import Cart from "../../models/cart.model.js";
import Product from "../../models/Products.model.js";
import AppError from "../../utils/AppError.util.js";
import CatchAsync from "../../utils/CatchAscync.util.js";

export const getCart = CatchAsync(async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id }).populate("products.product", "title price img slug stock isActive");
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, products: [] });
    }
    res.status(200).json({ message: "Cart fetched successfully", cart });
});

export const addProductToCart = CatchAsync(async (req, res) => {
    const { productId, quantity = 1 } = req.body;
    if (!productId) {
        throw new AppError("productId is required", 400);
    }

    const product = await Product.findOne({ _id: productId, isActive: true });
    if (!product) {
        throw new AppError("Product not found", 404);
    }
    if (product.stock < quantity) {
        throw new AppError("Insufficient stock", 400);
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        cart = await Cart.create({
            user: req.user._id,
            products: [{ product: product._id, quantity: Number(quantity), priceAtAddition: product.price }]
        });
        return res.status(200).json({ message: "Product added to cart", cart });
    }

    const existingItem = cart.products.find((item) => item.product.toString() === productId);
    if (existingItem) {
        const newQty = existingItem.quantity + Number(quantity);
        if (product.stock < newQty) {
            throw new AppError("Insufficient stock", 400);
        }
        cart = await Cart.findOneAndUpdate(
            { user: req.user._id, "products.product": productId },
            { $set: { "products.$.quantity": newQty, "products.$.priceAtAddition": product.price } },
            { new: true }
        );
    } else {
        cart = await Cart.findOneAndUpdate(
            { user: req.user._id },
            { $push: { products: { product: product._id, quantity: Number(quantity), priceAtAddition: product.price } } },
            { new: true }
        );
    }

    res.status(200).json({ message: "Product added to cart", cart });
});

export const updateCartQuantity = CatchAsync(async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
        throw new AppError("Quantity must be at least 1", 400);
    }

    const product = await Product.findOne({ _id: productId, isActive: true });
    if (!product) {
        throw new AppError("Product not found", 404);
    }
    if (product.stock < quantity) {
        throw new AppError("Insufficient stock", 400);
    }

    const cart = await Cart.findOneAndUpdate(
        { user: req.user._id, "products.product": productId },
        { $set: { "products.$.quantity": Number(quantity), "products.$.priceAtAddition": product.price } },
        { new: true }
    );
    if (!cart) {
        throw new AppError("Product not in cart", 404);
    }

    res.status(200).json({ message: "Cart updated", cart });
});

export const removeProductFromCart = CatchAsync(async (req, res) => {
    const { productId } = req.params;
    const cart = await Cart.findOneAndUpdate(
        { user: req.user._id },
        { $pull: { products: { product: productId } } },
        { new: true }
    );
    if (!cart) {
        throw new AppError("Cart not found", 404);
    }

    res.status(200).json({ message: "Product removed from cart", cart });
});

export const clearCart = CatchAsync(async (req, res) => {
    const cart = await Cart.findOneAndUpdate(
        { user: req.user._id },
        { $set: { products: [] } },
        { new: true }
    );
    res.status(200).json({ message: "Cart cleared", cart });
});

export const synchronizeCart = CatchAsync(async (req, res) => {
    const { products = [] } = req.body;
    const syncedProducts = [];
    for (const item of products) {
        const product = await Product.findOne({ _id: item.product, isActive: true });
        if (product && product.stock >= item.quantity && item.quantity >= 1) {
            syncedProducts.push({
                product: product._id,
                quantity: Number(item.quantity),
                priceAtAddition: product.price
            });
        }
    }

    const cart = await Cart.findOneAndUpdate(
        { user: req.user._id },
        { $set: { products: syncedProducts } },
        { new: true, upsert: true }
    );

    res.status(200).json({ message: "Cart synchronized", cart });
});
