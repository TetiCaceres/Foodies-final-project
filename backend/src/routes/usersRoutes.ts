import { Router } from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import { getCurrentUser, updateAvatar } from '../controllers/usersController.js';
import ctrlWrapper from '../helpers/ctrlWrapper.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/current', ctrlWrapper(getCurrentUser));
router.patch('/avatars', upload.single('avatar'), ctrlWrapper(updateAvatar));

export default router;
