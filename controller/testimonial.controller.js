import Testimonial from '../models/testimonial.model.js';
import mongoose from 'mongoose'; 

export const createTestimonial = async (req, res) => {
    try {
        const { product, name, role, comment, rating } = req.body;

        if (!product) return res.status(400).json({ message: "Product ID is required!" });

        const testimonial = new Testimonial({ 
            product, 
            name, 
            role, 
            comment, 
            rating: Number(rating) 
        });

        const createdTestimonial = await testimonial.save();
        res.status(201).json(createdTestimonial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getProductReviews = async (req, res) => {
    try {
        const { productId } = req.params;
        
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: "Invalid Product ID" });
        }

        const reviews = await Testimonial.find({ product: productId }).sort({ createdAt: -1 });
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
