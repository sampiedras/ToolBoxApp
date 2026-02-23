import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './endpoints';

const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

client.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('@AUTH_TOKEN');
    const type = await AsyncStorage.getItem('@AUTH_TYPE') || 'Bearer';
    if (token) {
      config.headers.Authorization = `${type} ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default client;
