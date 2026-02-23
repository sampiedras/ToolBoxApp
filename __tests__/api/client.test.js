require('regenerator-runtime/runtime');

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

const client = require('@api/client').default;

describe('api/client', () => {
  it('crea instancia axios con baseURL', () => {
    expect(client.defaults.baseURL).toBe('https://echo-serv.tbxnet.com');
  });

  it('tiene headers Content-Type y Accept', () => {
    expect(client.defaults.headers['Content-Type']).toBe('application/json');
    expect(client.defaults.headers.Accept).toBe('application/json');
  });

  it('tiene timeout configurado', () => {
    expect(client.defaults.timeout).toBe(10000);
  });

  it('tiene interceptor de request registrado', () => {
    expect(client.interceptors.request.handlers.length).toBeGreaterThan(0);
  });
});
