// Uncomment the code below and write your tests
import axios from 'axios';
// import { throttle } from 'lodash';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('throttledGetDataFromApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    const mockGet = jest.fn();
    const mockCreate = jest.fn(() => ({
      get: mockGet,
    }));
    mockedAxios.create.mockImplementation(mockCreate as any);
  });
  test('should create instance with provided base url', async () => {
    // Write your test here
    const response = { id: 1, name: 'name' };
    const mockGet = jest.fn().mockResolvedValue({ data: response });

    mockedAxios.create.mockReturnValue({
      get: mockGet,
    } as any);

    await throttledGetDataFromApi('some_path');
    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    // Write your test here
    const response = { id: 1, name: 'name' };
    const mockGet = jest.fn().mockResolvedValue({ data: response });

    mockedAxios.create.mockReturnValue({
      get: mockGet,
    } as any);

    await throttledGetDataFromApi('some_path');
    expect(mockGet).toHaveBeenCalledWith('some_path');
  });

  test('should return response data', async () => {
    // Write your test here
    const response = { id: 1, name: 'name' };
    const mockGet = jest.fn().mockResolvedValue({ data: response });

    mockedAxios.create.mockReturnValue({
      get: mockGet,
    } as any);

    await expect(throttledGetDataFromApi('some_path')).resolves.toBe(response);
  });
});
