import client from '@api/client';
import { ENDPOINTS } from '@api/endpoints';

export const login = async (sub = 'ToolboxMobileTest') => {
  const { data } = await client.post(ENDPOINTS.AUTH, { sub });
  return data;
};
