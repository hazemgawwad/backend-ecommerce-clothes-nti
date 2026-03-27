import User from '../models/user.model.js';

//    Get users
export const getUsers = async (req, res) => {
    const users = await User.find({});
    res.json(users);
};


//     Update user to admin
export const updateUserToAdmin = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.isAdmin = true;
        const updatedUser = await user.save();
        res.json(updatedUser);
    } else {
        res.status(404).json({ message: 'user not found' });
    }
};

//    Delete user
export const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        if (user.isAdmin) return res.status(400).json({ message: 'Cannot delete admin user' });
        await User.deleteOne({ _id: user._id });
        res.json({ message: 'user deleted successfully' });
    } else {
        res.status(404).json({ message: 'user not found' });
    }
};
