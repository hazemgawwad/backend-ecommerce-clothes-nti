import express from 'express';
import { getAdminStats } from '../controller/report.controller.js';
import { protect, admin } from '../midellware/auth.middlware.js';

const router = express.Router();

/**
 * @swagger
 * /api/reports/stats:
 *   get:
 *     summary: "إحصائيات الإدارة  (للأدمن فقط)"
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: تحليلات كاملة للمبيعات والمستخدمين
 */
router.get('/stats', protect, admin, getAdminStats);

export default router;