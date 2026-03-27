import express from 'express';
import{registerUser, 
    loginUser, 
    getUserProfile, 
    getUser, 
    deleteUser, 
    updateUser, updateUserProfile} from '../controller/user.controller.js';
import { protect,admin } from '../midellware/auth.middlware.js';


const router = express.Router();
router.route('/')
    .post(registerUser)
    .get(protect, admin, getUser);
router.post('/login', loginUser);
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);
router.route('/:id').delete(protect, admin, deleteUser)
.put(protect, admin, updateUser);


export default router;