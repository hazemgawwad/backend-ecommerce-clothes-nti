import express from "express";
import { protect,admin } from "../midellware/auth.middlware.js";
import { getProducts, createProduct, getProductById, updateProduct, deleteProduct } from "../controller/product.controller.js";
import { cacheMiddleware } from '../midellware/cache.midellware.js';

const router = express.Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: جلب قائمة المنتجات مع فلترة وبحث متقدم
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: البحث باسم المنتج
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: الفلترة حسب القسم (Category)
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: "الترتيب مثال: price (للأرخص) أو -price (للأغلى)"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: عدد المنتجات في الصفحة
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: رقم الصفحة
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", getProducts);
/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: جلب منتج بالـ ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/:id", cacheMiddleware(300), getProductById);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: إضافة منتج جديد
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", protect, admin, createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: تحديث منتج
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", protect, admin, updateProduct);
/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: حذف منتج
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", protect, admin, deleteProduct);

export default router;