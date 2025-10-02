import express, { Router } from 'express';
import {
  getInfoController,
  logoutController,
  signinController,
  signupController,
} from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const authRouter: Router = express.Router();

authRouter.post('/signin', signinController);
authRouter.post('/signin/new_token', signinController);
authRouter.post('/signup', signupController);
authRouter.post('/logout', logoutController);
authRouter.get('info', authMiddleware, getInfoController);
