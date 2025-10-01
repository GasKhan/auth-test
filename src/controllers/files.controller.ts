import { Request, Response } from 'express';
import fs from 'fs/promises';
import {
  deleteFile,
  getFile,
  getFileList,
  updateFile,
  upload,
} from '../models/files.models';
import { multerFileAdapter } from '../helpers/multer-file-adapter';

export const uploadController = async (req: Request, res: Response) => {
  const { file } = req.body;
  if (!file) throw new Error('File wasnt provided');

  const adaptedFile = multerFileAdapter(file);
  await upload(adaptedFile);

  res.json('File successfully uploaded');
};

export const fileListController = async (req: Request, res: Response) => {
  const { list_size: listSize = 10, page = 0 } = req.query;

  const fileList = await getFileList(+listSize, +page);
  res.json(fileList);
};

export const getFileController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (id) throw new Error('Id wasnt provided');

  const fileData = await getFile(+id);
  res.json(fileData);
};

export const downloadFileController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (id) throw new Error('Id wasnt provided');

  const file = await getFile(+id);
  if (!file) throw new Error('File now found');

  res.download(file.path, file.name, (err) => {
    console.log(err);
    throw new Error('Error while downloading a file');
  });
};

export const deleteFileController = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (id) throw new Error('Id wasnt provided');

  const file = await getFile(+id);
  if (!file) throw new Error('File now found');

  await fs.unlink(file.path);
  await deleteFile(+id);

  res.json({ message: 'File deleted successfully' });
};

export const updateFileController = async (req: Request, res: Response) => {
  const { file } = req.body;
  const { id } = req.params;
  if (id) throw new Error('Id wasnt provided');

  const oldFile = await getFile(+id);
  if (!oldFile) throw new Error('File now found');

  try {
    await fs.unlink(oldFile.filepath);
  } catch (err) {
    console.warn(
      'Warning: Old file not found on filesystem:',
      oldFile.filepath
    );
  }

  const adaptedFile = multerFileAdapter(file);
  await updateFile(+id, adaptedFile);

  res.json('File updated successfully');
};
