import pool from '../config/database';
import { FileFullRawData, FileRawData, FileType } from '../types/file.type';

export const upload = async (fileData: FileType) => {
  try {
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
  } catch (err) {
    console.error(err);
  }
};

export const getFileList = async (
  listSize: number,
  page: number
): Promise<FileRawData[]> => {
  const offset = listSize * page;
  try {
    const result = await pool.query<FileRawData[]>(
      `SELECT id, name, extension 
      FROM files
      LIMIT=? OFFSET=?
      `,
      [listSize, offset]
    );
    return result[0];
  } catch (err) {
    console.error(err);
    throw new Error('');
  }
};

export const getFile = async (id: number): Promise<FileFullRawData> => {
  try {
    const result = await pool.query<FileFullRawData[]>(
      'SELECT * FROM files WHERE id = ?',
      [id]
    );
    return result[0][0];
  } catch (err) {
    console.error(err);
    throw new Error('');
  }
};

export const deleteFile = async (id: number) => {
  try {
    const res = await pool.query('DELETE FROM files WHERE id = ?', [id]);
    return res;
  } catch (err) {
    console.error(err);
    throw new Error('Error while deleting file');
  }
};

export const updateFile = async (id: number, fileData: FileType) => {
  try {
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
  } catch (err) {
    console.error(err);
  }
};
