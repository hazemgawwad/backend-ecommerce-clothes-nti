import express from 'express';
import upload from '../midellware/upload.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: رفع صورة منتج
 *     tags: [Upload]
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: تم رفع الصورة بنجاح
 */
router.post('/', upload.single('image'), (req, res) => {
    res.send({
        status: 'success',
        image: `/${req.file.path}`
    });
});

export default router;