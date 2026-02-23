const { API_URL, ENDPOINTS } = require('@api/endpoints');

describe('api/endpoints', () => {
  it('API_URL está definida', () => {
    expect(API_URL).toBeDefined();
    expect(typeof API_URL).toBe('string');
  });

  it('ENDPOINTS tiene AUTH y DATA', () => {
    expect(ENDPOINTS.AUTH).toBe('/v1/mobile/auth');
    expect(ENDPOINTS.DATA).toBe('/v1/mobile/data');
  });
});
