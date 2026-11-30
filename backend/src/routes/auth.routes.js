const { Router, json } = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { authLimiter } = require("../middlewares/rateLimit.middleware")

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access public
 */

authRouter.post('/register',authLimiter, authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description Logged in a user with email and password
 * @access public
 */

authRouter.post('/login',authLimiter, authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Clear token from users cookie and add the token in blacklist
 * @access public
 */

authRouter.get('/logout', authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */

authRouter.get(
  '/get-me',
  authMiddleware.authUser,
  authController.getMeController,
);

module.exports = authRouter;
