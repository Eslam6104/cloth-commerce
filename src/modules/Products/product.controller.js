import Product from "../../models/Products.model.js";
import AppError from "../../utils/AppError.util.js";
import { unlink } from "fs/promises";
import mongoose from "mongoose";
import path from "path";
import Category from "../../models/categories.model.js";
export const createProduct = async (req, res, next) => {
    try {
        const { title, description, stock, slug, price, categorySlug, newArrival, BestSeller } = req.body;
        if (!title || !description || price === undefined || stock === undefined || !slug || !categorySlug) {
            throw new AppError("Title, description, price, stock and slug are required", 400);
        }
        const numericPrice = Number(price);
        const numericStock = Number(stock);
        const isNewArrival = newArrival === "true" || newArrival === true;
        const isBestSeller = BestSeller === "true" || BestSeller === true;
        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            throw new AppError("Price must be a positive number", 400);
        }

        if (!Number.isInteger(numericStock) || numericStock < 0) {
            throw new AppError("Stock must be a non-negative integer", 400);
        }

        if (!req.file) {
            throw new AppError("Product image is required", 400);
        }
        const category = await Category.findOne({ slug: categorySlug, isActive: true });
        if (!category) {
            throw new AppError("Category not found", 404);
        }

        const img = `/uploads/products/${req.file.filename}`;

        const existingProduct = await Product.findOne({ slug });
        if (existingProduct) {
            throw new AppError("Product with this slug already exists", 409);
        }
        const product = await Product.create({ title, description, img,stock: numericStock, slug, price: numericPrice, category: category._id,NewArrival: isNewArrival, BestSeller: isBestSeller });
        res.status(201).json({ message: "Product created successfully", product });
    }
    catch (err) {
        try {
            if (req.file?.path) {
                await unlink(req.file.path);
            }
        } catch (fileError) {
            console.error("Failed to remove uploaded image:", fileError);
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

        const { title, description, stock, slug, newArrival, BestSeller, categorySlug, price } = req.body;
  
        const updateData = {};
        if (title) updateData.title = title;
        if (description) updateData.description = description;
        if (stock) {
            const numericStock = Number(stock);
            if (!Number.isInteger(numericStock)) {
                throw new AppError("Stock must be a non-negative integer", 400);
            }
            updateData.stock = numericStock;
        }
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
        if (categorySlug) {
            const category = await Category.findOne({ slug: categorySlug, isActive: true });
            if (!category) {
                throw new AppError("Category not found", 404);
            }
            updateData.categorySlug = category._id;
        }
        if (newArrival !== undefined) {
            updateData.NewArrival = newArrival === "true" || newArrival === true;
        }
        if (BestSeller !== undefined) {

            updateData.BestSeller = BestSeller === "true" || BestSeller === true;
        }
       if (price) {
         const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
        throw new AppError("Price must be a positive number", 400);
    }
    updateData.price = Number(price);
}
        if (req.file) {
            updateData.img = `/uploads/products/${req.file.filename}`;
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true },{ runValidators: true });
        res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
        if (req.file&&product.img) {
            
                const oldImagePath = path.resolve(
                    process.env.UPLOAD_PATH,
                    "products",
                    path.basename(product.img));
                await unlink(oldImagePath);
            
            updateData.img = `/uploads/products/${req.file.filename}`;
        }

    }
    catch (err) {
        if (req.file?.path) {
            try {
                await unlink(req.file.path);
            } catch (err) {
                console.error("Failed to remove uploaded image:", err);
            }
        }
        next(err);
    }
}
export const getAllProducts = async (req, res, next) => {
    try {
        const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
        const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 6));
        const skip = (page - 1) * limit;
        const totalResults = await Product.countDocuments({ isActive: true });
        const products = await Product.aggregate([
            { $match: { isActive: true } },
            { $sort: { createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
            {
                $project:
                {
                    title: 1,
                    description: 1,
                    img: 1,
                    slug: 1,
                    price: 1,
                    category: 1,
                    NewArrival: 1,
                    BestSeller: 1,
                    stock: 1,

                }

            },

        ])
        res.status(200).json({
            message: "Products retrieved successfully",
            products,
            pagination: {
                page,
                limit,
                totalPages: Math.ceil(totalResults / limit),
                totalResults,
            },
        });
    }
    catch (err) {
        next(err);
    }
}
export const getProductBySlug = async (req, res, next) => {

    try {
        const { slug } = req.params;
        const product = await Product.findOne({ slug: slug, isActive: true }, { isActive: 1, title: 1, description: 1, img: 1, stock: 1, slug: 1 ,price: 1,
    category: 1});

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
