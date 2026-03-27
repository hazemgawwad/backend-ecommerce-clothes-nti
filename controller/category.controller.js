import Category from '../models/category.model.js';
import { catchAsync } from "../utilites/catch-async.utilites.js";


export const createCategory = catchAsync(async (req, res, next) => {
    const category = await Category.create(req.body);
    res.status(201).json({ status: 'success', data: category });
});


export const getCategories = catchAsync(async (req, res, next) => {
    const categories = await Category.find().populate('parent');
    res.status(200).json({ status: 'success', results: categories.length, data: categories });
});