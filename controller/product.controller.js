import { catchAsync } from "../utilites/catch-async.utilites.js";
import Product from '../models/product.model.js';
import Category from '../models/category.model.js'; 
import AppError from "../utilites/appError.utilites.js";

export const getProducts = catchAsync(async (req, res, next) => {
    const pageSize = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;

    const queryObj = {};
    
    if (req.query.keyword) {
        queryObj.name = { $regex: req.query.keyword, $options: 'i' };
    }

    if (req.query.category && req.query.category !== 'all') {
        const subCategories = await Category.find({ parent: req.query.category }).select('_id');
        const ids = subCategories.map(cat => cat._id);
        
        queryObj.category = { $in: [req.query.category, ...ids] };
    }

    if (req.query.price) {
        let priceStr = JSON.stringify(req.query.price);
        priceStr = priceStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
        queryObj.price = JSON.parse(priceStr);
    }

    let apiQuery = Product.find(queryObj).populate({
        path: 'category',
        select: 'name parent',
        populate: { path: 'parent', select: 'name' }
    });

    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        apiQuery = apiQuery.sort(sortBy);
    } else {
        apiQuery = apiQuery.sort('-createdAt'); 
    }

    const count = await Product.countDocuments(queryObj);
    const products = await apiQuery
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    return res.status(200).json({
        status: 'success',
        results: products.length,
        totalProducts: count,
        page,
        pages: Math.ceil(count / pageSize),
        data: { products }
    });
});

export const getProductById = catchAsync(async (req, res, next) => {
    const product = await Product.findById(req.params.id).populate({
        path: 'category',
        populate: { path: 'parent' }
    });
    
    if (!product) {
        return next(new AppError('Product not found', 404));
    }
    
    return res.status(200).json({ status: 'success', data: { product } });
});

export const createProduct = catchAsync(async (req, res, next) => {
    const product = new Product({
        ...req.body,
        user: req.user?._id || "64a73153624dd1bc0945ad98" 
    });

    const createdProduct = await product.save();
    return res.status(201).json({ 
        status: 'success', 
        data: createdProduct 
    });
});

export const deleteProduct = catchAsync(async (req, res, next) => {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    await product.deleteOne();
    return res.status(200).json({ status: 'success', message: 'Product deleted successfully' });
});

export const updateProduct = catchAsync(async (req, res, next) => {
    const { name, price, description, image, brand, category, countInStock } = req.body;
    
    let product = await Product.findById(req.params.id);

    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.image = image || product.image;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;

    await product.save(); 
    
    const updatedProduct = await Product.findById(product._id).populate({
        path: 'category',
        populate: { path: 'parent' }
    });

    return res.status(200).json({ 
        status: 'success', 
        data: { product: updatedProduct } 
    });
});