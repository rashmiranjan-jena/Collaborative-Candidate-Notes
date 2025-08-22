export const getToken = (): string | null => localStorage.getItem('token');
export const setToken = (token: string): void => localStorage.setItem('token', token);
export const removeToken = (): void => localStorage.removeItem('token');
export const getUserId = (): string | null => localStorage.getItem('userId');
export const setUserId = (userId: string): void => localStorage.setItem('userId', userId);