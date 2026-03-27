dotenv.config();
import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import { corsMiddleware } from './midellware/cors.middleware.js';
import globalErrorHandler from './midellware/error.middlware.js';
import AppError from './utilites/appError.utilites.js';

import userRoutes from './router/user.routes.js';
import productRoutes from './router/product.routes.js';
import authRoutes from './router/auth.route.js';
import orderRoutes from './router/order.routes.js';
import reportRoutes from './router/report.route.js';
import adminRoutes from './router/admin.route.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const init = async () => {
    await connectDB();
    const app = express();

    app.use(corsMiddleware);
    app.use(express.json());
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

    app.use('/api/v1/user', userRoutes);
    app.use('/api/v1/product', productRoutes);
    app.use('/api/v1/auth', authRoutes);
    app.use('/api/v1/order', orderRoutes);
    app.use('/api/v1/report', reportRoutes);
    app.use('/api/v1/admin', adminRoutes);

    app.use((req, res, next) => {
        next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
    });

    app.use(globalErrorHandler);

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
        console.log(`server started at port ${port}`);
    });
};

init();






