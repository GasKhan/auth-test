import { FileType, MulterFile } from '../types/file.type';

export const multerFileAdapter = (multerFile: MulterFile): FileType => {
  const [name, extension] = multerFile.originalname.split('.');
  return {
    name,
    extension,
    path: multerFile.path,
    mimetype: multerFile.mimetype,
    size: multerFile.size,
  };
};
