import express from 'express';
import { getUsers, deleteUser, updateUserToAdmin } from '../controller/admin.controller.js';
import { protect } from '../midellware/auth.middlware.js'; 
import { adminOnly } from '../midellware/role.middleware.js'; 
import { runBackup } from '../services/backup.service.js';
import { runRestore } from '../services/restore.service.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/users', getUsers);
router.route('/users/:id')
    .delete(deleteUser)
    .put(updateUserToAdmin);
    router.post('/backup', async (req, res) => {
    try {
        const result = await runBackup();
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/restore', async (req, res) => {
    try {
        const { folderName } = req.body;
        const result = await runRestore(folderName);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;