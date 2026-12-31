import { Router } from 'express'
import { registerUser, loginUser, getMe, updateMe, updatePassword } from '../controllers/auth/index.js'
import { requireAuth } from '../middlewares/authMiddleware.js'

const router = Router();

// Publicas
router.post('/register', registerUser)
router.post('/login', loginUser)
// Privadas
router.get('/me', requireAuth, getMe)
router.put('/me', requireAuth, updateMe)
router.patch('./password', requireAuth, updatePassword)

export default router