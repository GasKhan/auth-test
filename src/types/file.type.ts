import { RowDataPacket } from 'mysql2';

export type FileType = {
  id?: number;
  name: string;
  extension: string;
  path: string;
  mimetype: string;
  size: string;
  createdAt?: Date;
};

export type MulterFile = {
  fieldname: string;
  path: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: string;
};

export type FileRawData = RowDataPacket & {
  id: number;
  name: string;
  extension: string;
};

export type FileFullRawData = RowDataPacket & FileType;
