import { Router } from 'express';
import * as orderController from '../controllers/order.controller';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/', orderController.getUserOrders);
router.get('/:id', orderController.getOrderById);
router.post('/', orderController.createOrder);
router.put('/:id/cancel', orderController.cancelOrder);

// Admin routes
router.put('/:id/status', authorizeAdmin, orderController.updateOrderStatus);

export default router;