import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { catchAsync } from "../utilites/catch-async.utilites.js";
import AppError from "../utilites/appError.utilites.js";

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '5d' });
};

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    return next(new AppError('Invalid email or password', 401));
  }

  const token = signToken(user._id);

  res.status(200).json({
    status: 'success',
    token,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone, 
      address: user.address,
      isAdmin: user.isAdmin
    }
  });
});

export const registerUser = catchAsync(async (req, res, next) => {
  const { name, email, password, phone, address } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) return next(new AppError('User already exists', 400));

  const user = await User.create({
    name,
    email,
    password,
    phone,  
    address 
  });

  const token = signToken(user._id);

res.status(200).json({
  status: 'success',
  token,
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  address: user.address,
  isAdmin: user.isAdmin 
});
});