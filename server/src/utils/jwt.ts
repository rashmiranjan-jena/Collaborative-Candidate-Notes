import jwt from 'jsonwebtoken';

export const signToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: '1d' });
};