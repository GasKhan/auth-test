import express, { Router } from 'express';
import pool from '../config/database';
import { signinController } from '../controllers/auth.controller';

export const authRouter: Router = express.Router();

authRouter.post('/signin', signinController);
authRouter.post('/signin/new_token', signinController);
authRouter.post('/signup', signinController);
