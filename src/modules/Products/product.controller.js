import Product from "./Products.model.js";
import AppError from "../../utils/AppError.util.js";
import { unlink } from "fs/promises";
import mongoose from "mongoose";
import path from "path";
import Category from "../../models/categories.model.js";
export const createProduct = async (req, res, next) => {
    try {
        const { title, description, stock, slug,price,categorySlug,newArrival,BestSeller } = req.body;
         const category = await Category.findOne({ slug: categorySlug, isActive: true });
        if (!category) {
            throw new AppError("Category not found", 404);
        }
        if (!req.file) {
            throw new AppError("Product image is required", 400);
        }
        const img = `/uploads/products/${req.file.filename}`;
        if (!title || !description || !price || stock=== undefined || !slug|| !categorySlug) {
            throw new AppError("Title, description, price, stock and slug are required", 400);
        }
        const existingProduct = await Product.findOne({ slug });
        if (existingProduct) {
            throw new AppError("Product with this slug already exists", 409);
        }
        const product = await Product.create({ title, description, img, stock, slug, price, category: category._id, newArrival, BestSeller });
        res.status(201).json({ message: "Product created successfully", product });
    }
    catch (err) {
        if (req.file) {
            await unlink(req.file.path);
        }
    
        next(err);
    }
}
export const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new AppError("Invalid product ID", 400);
        }
       
        const { title, description, stock, slug,newArrival,BestSeller } = req.body;
        const updateData = {};
        if (title) updateData.title = title;
        if (description) updateData.description = description;
        if (stock) updateData.stock = stock;
        const product = await Product.findById(id);
        if (!product) {
            throw new AppError("Product not found", 404);
        }
        if (slug) {
            const existingProduct = await Product.findOne({ slug, _id: { $ne: id } });
            if (existingProduct) {
                throw new AppError("Product with this slug already exists", 409);
            }
            updateData.slug = slug;
        }
        if (newArrival !== undefined) {
            updateData.newArrival = newArrival;
        }
        if (BestSeller !== undefined) {
            updateData.BestSeller = BestSeller;
        }
        if (req.file) {
              const oldImagePath = path.resolve(
                    process.env.UPLOAD_PATH,
                    "products",
                    path.basename(product.img));
            await unlink(oldImagePath);
            updateData.img = `/uploads/products/${req.file.filename}`;
        }
        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
        res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
      
    
    }
    catch (err) {
        next(err);
    }
    }
export const getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.aggregate([
            { $match: { isActive: true } },
            { sort: { createdAt: -1 } },
            {
                $project:
                {
                    title: 1,
                    description: 1,
                    img: 1,
                    slug: 1,
                    stock: { $cond: { if: { $lt: ["$stock", 4] }, then: "$stock", else: "$$REMOVE" } }

                }

            },

        ])
        res.status(200).json({ message: "Products retrieved successfully", products });
    }
    catch (err) {
        next(err);
    }
}
export const getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(id, { isActive: 1, title: 1, description: 1, img: 1, stock: 1, slug: 1 });

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product retrieved successfully", product });
    }
    catch (err) {
        next(err);
    }
}
export const deleteProduct = async (req, res, next) => {
const { id } = req.params;
    try {
        const product = await Product.findById(id);
        if (!product) {
            throw new AppError("Product not found", 404);
        }
        await Product.findByIdAndUpdate(id, { isActive: false });
        res.status(200).json({ message: "Product deleted successfully" });
    }
    catch (err) {
        next(err);
    }


}