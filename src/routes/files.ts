import express, { Router } from 'express';
import multer from 'multer';
import {
  deleteFileController,
  downloadFileController,
  fileListController,
  getFileController,
  updateFileController,
  uploadController,
} from '../controllers/files.controller';

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const multerUpload = multer({ storage });

export const filesRouter: Router = express.Router();

filesRouter.post('/upload', multerUpload.single('file'), uploadController);
filesRouter.get('/list', fileListController);
filesRouter.delete('/delete/:id', deleteFileController);
filesRouter.get('/:id', getFileController);
filesRouter.get('/download/:id', downloadFileController);
filesRouter.put(
  '/update/:id',
  multerUpload.single('file'),
  updateFileController
);
