require('regenerator-runtime/runtime');

const mockGet = jest.fn();
jest.mock('@api/client', () => ({
  __esModule: true,
  default: {
    get: mockGet,
  },
}));

const { getCarouselsData } = require('@services/dataService');

describe('dataService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('getCarouselsData hace GET a /v1/mobile/data', async () => {
    const mockData = { carousels: [] };
    mockGet.mockResolvedValue({ data: mockData });
    const result = await getCarouselsData();
    expect(mockGet).toHaveBeenCalledWith('/v1/mobile/data');
    expect(result).toEqual(mockData);
  });
});
