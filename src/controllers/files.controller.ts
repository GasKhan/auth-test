import { NextFunction, Request, Response } from 'express';
import fs from 'fs/promises';
import {
  deleteFile,
  getFile,
  getFileList,
  updateFile,
  upload,
} from '../models/files.models';
import { multerFileAdapter } from '../helpers/multer-file-adapter';
import {
  BadRequestError,
  DatabaseError,
  NotFoundError,
} from '../errors/custom-errors';

export const uploadController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { file } = req.body;
    if (!file) next(new BadRequestError('File wasnt provided'));

    const adaptedFile = multerFileAdapter(file);
    await upload(adaptedFile);

    res.json('File successfully uploaded');
  } catch (err) {
    next(err);
  }
};

export const fileListController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { list_size: listSize = 10, page = 0 } = req.query;

    const fileList = await getFileList(+listSize, +page);
    res.json(fileList);
  } catch (err) {
    next(err);
  }
};

export const getFileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    if (!id) next(new BadRequestError('Id wasnt provided'));

    const fileData = await getFile(+id);
    res.json(fileData);
  } catch (err) {
    next(err);
  }
};

export const downloadFileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    if (!id) next(new BadRequestError('Id wasnt provided'));

    const file = await getFile(+id);
    if (!file) next(new NotFoundError('File not found'));

    res.download(file.path, file.name, (err) => {
      console.log(err);
      next(new DatabaseError('Error while downloadin file'));
    });
  } catch (err) {
    next(err);
  }
};

export const deleteFileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    if (!id) next(new BadRequestError('Id wasnt provided'));

    const file = await getFile(+id);
    if (!file) next(new NotFoundError('File not found'));

    await fs.unlink(file.path);
    await deleteFile(+id);

    res.json({ message: 'File deleted successfully' });
  } catch (err) {
    next(err);
  }
};

export const updateFileController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { file } = req.body;
    const { id } = req.params;
    if (!id) next(new BadRequestError('Id wasnt provided'));

    const oldFile = await getFile(+id);
    if (!file) next(new NotFoundError('File not found'));

    try {
      await fs.unlink(oldFile.filepath);
    } catch (err) {
      next(
        new NotFoundError(
          'Warning: Old file not found on filesystem:' + oldFile.filepath
        )
      );
    }

    const adaptedFile = multerFileAdapter(file);
    await updateFile(+id, adaptedFile);

    res.json('File updated successfully');
  } catch (err) {
    next(err);
  }
};
