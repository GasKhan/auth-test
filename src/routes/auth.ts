import express, { Router } from 'express';
import {
  getInfoController,
  signinController,
} from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const authRouter: Router = express.Router();

authRouter.post('/signin', signinController);
authRouter.post('/signin/new_token', signinController);
authRouter.post('/signup', signinController);
authRouter.get('info', authMiddleware, getInfoController);
