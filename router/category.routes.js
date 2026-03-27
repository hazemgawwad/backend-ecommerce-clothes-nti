import express from 'express';
import { createCategory, getCategories } from '../controller/category.controller.js';
import { protect, admin } from '../midellware/auth.middlware.js';

const router = express.Router();

router.route('/')
    .get(getCategories)
    .post(protect, admin, createCategory);

export default router;