import Order from '../models/order.model.js';
import Product from '../models/product.model.js';
import User from '../models/user.model.js';
import { catchAsync } from "../utilites/catch-async.utilites.js";

export const getAdminStats = catchAsync(async (req, res, next) => {
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();

    const revenue = await Order.aggregate([
        { $match: { isPaid: true } },
        { $group: { _id: null, totalSales: { $sum: "$totalPrice" } } }
    ]);

    const monthlySales = await Order.aggregate([
        { $match: { isPaid: true } },
        {
            $group: {
                _id: { $month: "$paidAt" },
                totalAmount: { $sum: "$totalPrice" },
                count: { $sum: 1 }
            }
        },
        { $sort: { "_id": 1 } }
    ]);

    const topProducts = await Order.aggregate([
        { $unwind: "$orderItems" },
        {
            $group: {
                _id: "$orderItems.product",
                name: { $first: "$orderItems.name" },
                totalQty: { $sum: "$orderItems.qty" },
                totalRevenue: { $sum: { $multiply: ["$orderItems.qty", "$orderItems.price"] } }
            }
        },
        { $sort: { totalQty: -1 } },
        { $limit: 5 }
    ]);

    res.json({
        status: 'success',
        data: {
            summary: {
                users: totalUsers,
                products: totalProducts,
                orders: totalOrders,
                totalRevenue: revenue[0]?.totalSales || 0
            },
            monthlySales,
            topProducts
        }
    });
});