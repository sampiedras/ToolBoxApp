import client from '@api/client';
import { ENDPOINTS } from '@api/endpoints';

export const getCarouselsData = async () => {
  const { data } = await client.get(ENDPOINTS.DATA);
  return data;
};
