// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import { join } from 'path';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';

jest.mock('path', () => ({
  join: jest.fn(),
}));

jest.mock('fs', () => ({
  existsSync: jest.fn(),
}));
jest.mock('fs/promises', () => ({
  readFile: jest.fn(),
}));

const mockedExistsSync = existsSync as jest.MockedFunction<typeof existsSync>;
const mockedReadFile = readFile as jest.MockedFunction<typeof readFile>;

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    // Write your test here
    const mockCallback = jest.fn();

    doStuffByTimeout(mockCallback, 500);

    jest.advanceTimersByTime(500);

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });

  test('should call callback only after timeout', () => {
    // Write your test here
    const mockCallback = jest.fn();

    doStuffByTimeout(mockCallback, 500);
    expect(mockCallback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(500);

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const mockCallback = jest.fn();

    doStuffByInterval(mockCallback, 500);
    expect(mockCallback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(500);

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const mockCallback = jest.fn();

    doStuffByInterval(mockCallback, 500);
    expect(mockCallback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(500);
    jest.advanceTimersByTime(500);
    jest.advanceTimersByTime(500);

    expect(mockCallback).toHaveBeenCalledTimes(3);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    // Write your test here
    await readFileAsynchronously('mock_path');
    expect(join).toBeCalledWith(__dirname, 'mock_path');
  });

  test('should return null if file does not exist', async () => {
    // Write your test here

    mockedExistsSync.mockReturnValueOnce(false);
    const res = await readFileAsynchronously('mock_path');
    expect(res).toBeNull();
  });

  test('should return file content if file exists', async () => {
    // Write your test here
    const mockFullPath = join(__dirname, 'mock_path');
    const mockBuffer = Buffer.from('file content');

    mockedExistsSync.mockReturnValueOnce(true);
    mockedReadFile.mockResolvedValueOnce(mockBuffer);

    const result = await readFileAsynchronously('mock_path');

    expect(mockedExistsSync).toHaveBeenCalledWith(mockFullPath);
    expect(mockedReadFile).toHaveBeenCalledWith(mockFullPath);

    expect(result).toBe('file content');
  });
});
