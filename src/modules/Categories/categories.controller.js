import Category from "../../models/categories.model.js";
import AppError from "../../utils/AppError.util.js";
import mongoose from "mongoose";
import path from "path";
import { unlink } from "fs/promises";
export const createCategory = async (req, res, next) => {
    try{
        const { title, slug,description } = req.body;
        const parentId = req.body.parent || null;
        let parent = null;
        if(!title||!slug||!description){
        throw new AppError("Title and slug are required", 400);
        }
        if (!req.file) {
            throw new AppError("Category image is required", 400);
        }
          if(slug){
            const existSlug = await Category.findOne({ slug });
            if (existSlug) {
                throw new AppError("Slug already exists", 400);
            }
        }
       if (parentId ) {
        if (!mongoose.Types.ObjectId.isValid(parentId)) {
        throw new AppError("Invalid parent category ID", 400);
       }
        parent = await Category.findOne({
        _id: parentId,
        isActive: true,
        parent: null,
    });

    if (!parent) {
        throw new AppError("Parent category not found", 404);
    }

    }
        const category =await  Category.create({ title, slug, img: `/uploads/categories/${req.file.filename}`, description,parent: parentId });
    
        res.status(201).json({ message: "Category created successfully", category });
    }
    catch(err){
        if (req.file?.path) {
    try {
        console.log("TRYING TO DELETE:", req.file.path);
        await unlink(req.file.path);
        console.log("IMAGE DELETED:", req.file.path);
    } catch (err) {
        console.error("CLEANUP ERROR:", err);
    }
}
    next(err);
    }
}
export const getAllCategories = async (req, res, next) => {
    try{
        const categories = await Category.find({isActive: true}).populate('parent', 'title slug').sort({title: 1});;
        if(!categories){
            throw new AppError("No categories found", 404);
        }
        res.status(200).json({ message: "Categories fetched successfully", categories })
    }
    catch(err){
        next(err);
    }
}
export const getCategoryBySlug = async (req, res, next) => {
    try{
        const { slug } = req.params;
        const category = await Category.findOne({ slug, isActive: true }, { isActive: 1, title: 1, description: 1, img: 1, slug: 1, parent: 1 }).populate('parent', 'title slug');
        if(!category){
            throw new AppError("Category not found", 404);
        }
        res.status(200).json({ message: "Category fetched successfully", category });
    }
    catch(err){
        next(err);
    }
}
export const updateCategory = async (req, res, next) => {
try{
    const { id } = req.params;
    const oldCategory = await Category.findById(id);
    if (!oldCategory) {
    throw new AppError("Category not found", 404);
    }
    const { title, slug, parentId,description } = req.body;
    const updateData = {};
    if (title) updateData.title = title;
    if (slug) {
        const existSlug = await Category.findOne({ slug });
        if (existSlug && existSlug._id.toString() !== id) {
            throw new AppError("Slug already exists", 400);
        }
        updateData.slug = slug;
    }
    if (description) {
        updateData.description = description;
    }
    if (parentId) {
        if(parentId === id) {
            throw new AppError("A category cannot be its own parent", 400);
        }  
        if (!mongoose.Types.ObjectId.isValid(parentId)) {
            throw new AppError("Invalid parent category ID", 400);
        }
        const parentCategory = await Category.findOne({ _id: parentId, isActive: true, parent: null });
        if (!parentCategory) {
            throw new AppError("Parent category not found", 404);
        }
        let hasChildren = await Category.findOne({ parent: id, isActive: true });
        if (hasChildren) {
            throw new AppError("Cannot set a parent category for a category before moving its children", 400);
        }
        updateData.parent = parentId;
    }  
    if (req.file) {
        updateData.img = `/uploads/categories/${req.file.filename}`;
    }
      const isActive =req.body.isActive;
    if (typeof isActive !== 'undefined') {

        updateData.isActive = isActive=== 'true' || isActive === true;
        let hasChildren = await Category.updateMany({ parent: id, isActive: false }, { isActive: true });
    }
      const category = await Category.findByIdAndUpdate(id, updateData, { new: true });

    if (req.file && oldCategory.img) {
    const oldImagePath = path.resolve(
        process.env.UPLOAD_PATH,
        "categories",
        path.basename(oldCategory.img)
    );

    try {
        await unlink(oldImagePath);
    } catch (err) {
        if (err.code !== "ENOENT") {
            console.error("Could not delete the old category image:", err);
        }
    }
}
    if(Object.keys(updateData).length===0){
       throw new AppError("No fields to update", 400);
    }
   
  
  res.status(200).json({ message: "Category updated successfully", category });
}

catch(err){
       if (req.file?.path) {
        try {
            await unlink(req.file.path);
        } catch (cleanupError) {
            console.error("Could not remove the uploaded image:", cleanupError);
        }
    }
    next(err);
}
}
export const deleteCategory = async (req, res, next) => {
    try{
        const { id } = req.params;
        const category = await Category.findById(id);
        if(!category){
            throw new AppError("Category not found", 404);
        }
        let hasChildren = await Category.updateMany(  { parent: id, isActive: true }, { isActive: false });
        let inActiveData = await Category.findByIdAndUpdate(id, { isActive: false });
        res.status(200).json({ message: "Category deleted successfully" ,inActiveData});
    }
    catch(err){
        next(err);
    }
}

export const getCategoriesWithChildren = async (req, res, next) => {
    try {
        const categories = await Category.aggregate([
            { $match: { isActive: { $ne: false }, parent: null } },
            { $sort: { title: 1 } },
            {
                $lookup: {
                    from: Category.collection.name,
                    let: { parentId: "$_id" },
                    pipeline: [
                        {
                            $match: {
                                isActive: { $ne: false },
                                $expr: { $eq: ["$parent", "$$parentId"] }
                            }
                        },
                        { $sort: { title: 1 } }
                    ],
                    as: "children"
                }
            }
        ]);
        res.status(200).json({ message: "Categories retrieved successfully", categories });
    } catch (err) {
        next(err);
    }
};
