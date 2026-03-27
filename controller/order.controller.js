import mongoose from 'mongoose';
import Order from '../models/order.model.js';
import Product from '../models/product.model.js';

// @desc    Create new order
export const addOrderItems = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {
            orderItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        } = req.body;

        if (!orderItems || orderItems.length === 0) {
            throw new Error('no order items');
        }

        for (const item of orderItems) {
            const product = await Product.findById(item.product).session(session);

            if (!product) {
                throw new Error(`Product not found: ${item.name}`);
            }

            if (product.countInStock < item.qty) {
                throw new Error(`Insufficient quantity of ${product.name}. Available: ${product.countInStock}`);
            }

            await Product.updateOne(
                { _id: item.product },
                { $inc: { countInStock: -item.qty } },
                { session }
            );
        }

        const order = new Order({
            orderItems: orderItems.map((x) => ({
                product: x.product,
                name: x.name,
                qty: x.qty,
                price: x.price,
                image: x.image || '/uploads/placeholder.png', 
                _id: undefined 
            })),
            user: req.user._id,
            shippingAddress,
            paymentMethod,
            itemsPrice, 
            taxPrice,
            shippingPrice,
            totalPrice,
        });

        const createdOrder = await order.save({ session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({ status: 'success', data: createdOrder });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

export const updateOrderToPaid = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
            id: 'PAY_ID_' + Math.random().toString(36).substr(2, 9),
            status: 'completed',
            update_time: new Date().toISOString(),
            email_address: req.user.email,
        };

        const updatedOrder = await order.save({ validateBeforeSave: false });
        res.json({ status: 'success', data: updatedOrder });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateOrderToDelivered = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            order.isDelivered = true;
            order.deliveredAt = Date.now();
            
            const updatedOrder = await order.save({ validateBeforeSave: false });
            res.json({ status: 'success', data: updatedOrder });
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ status: 'success', results: orders.length, data: orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');
        if (!order) return res.status(404).json({ message: 'Order not found' });

        if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            return res.status(403).json({ message: 'You are not allowed to view this order' });
        }
        res.json({ status: 'success', data: order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'name phone email').sort({ createdAt: -1 });
        res.json({ status: 'success', data: orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            await order.deleteOne();
            res.json({ status: 'success', message: 'Order deleted successfully' });
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};