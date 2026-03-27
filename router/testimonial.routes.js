import express from 'express';
import { getProductReviews, createTestimonial } from '../controller/testimonial.controller.js';

const router = express.Router();

router.route('/').post(createTestimonial); // للإنشاء
router.route('/:productId').get(getProductReviews); // لجلب تقييمات منتج محدد

export default router;