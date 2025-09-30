import { RowDataPacket } from 'mysql2';

export type UserData = {
  id?: number;
  name: string;
  email: string;
  password: string;
};

export type UserDataRow = RowDataPacket & UserData;
