require('regenerator-runtime/runtime');

const mockPost = jest.fn();
jest.mock('@api/client', () => ({
  __esModule: true,
  default: {
    post: mockPost,
  },
}));

const { login } = require('@services/authService');

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('login hace POST a /v1/mobile/auth con sub', async () => {
    mockPost.mockResolvedValue({ data: { token: 't', type: 'Bearer' } });
    const result = await login('ToolboxMobileTest');
    expect(mockPost).toHaveBeenCalledWith('/v1/mobile/auth', { sub: 'ToolboxMobileTest' });
    expect(result).toEqual({ token: 't', type: 'Bearer' });
  });

  it('login usa sub por defecto ToolboxMobileTest', async () => {
    mockPost.mockResolvedValue({ data: {} });
    await login();
    expect(mockPost).toHaveBeenCalledWith('/v1/mobile/auth', { sub: 'ToolboxMobileTest' });
  });
});
