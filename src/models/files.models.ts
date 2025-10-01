import pool from '../config/database';
import { FileFullRawData, FileRawData, FileType } from '../types/file.type';

export const upload = async (fileData: FileType) => {
  const result = await pool.query(
    `INSERT INTO files ( name, extension, path, mime_type, size )
      VALUES(?,?,?,?)  
      `,
    [
      fileData.name,
      fileData.extension,
      fileData.path,
      fileData.mimetype,
      fileData.size,
    ]
  );
  return result;
};

export const getFileList = async (
  listSize: number,
  page: number
): Promise<FileRawData[]> => {
  const offset = listSize * page;
  const result = await pool.query<FileRawData[]>(
    `SELECT id, name, extension 
      FROM files
      LIMIT=? OFFSET=?
      `,
    [listSize, offset]
  );
  return result[0];
};

export const getFile = async (id: number): Promise<FileFullRawData> => {
  const result = await pool.query<FileFullRawData[]>(
    'SELECT * FROM files WHERE id = ?',
    [id]
  );
  return result[0][0];
};

export const deleteFile = async (id: number) => {
  const res = await pool.query('DELETE FROM files WHERE id = ?', [id]);
  return res;
};

export const updateFile = async (id: number, fileData: FileType) => {
  const result = await pool.query(
    'UPDATE files SET name = ?,extension = ?, path = ?, mime_type = ?, size = ? WHERE id = ?',
    [
      fileData.name,
      fileData.extension,
      fileData.path,
      fileData.mimetype,
      fileData.size,
      id,
    ]
  );
  return result;
};
