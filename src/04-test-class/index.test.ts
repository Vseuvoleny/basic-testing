// Uncomment the code below and write your tests
import { getBankAccount } from '.';
import { random } from 'lodash';
import { jest } from '@jest/globals';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));

const mockedRandom = random as jest.MockedFunction<typeof random>;

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const bankAccountIntance = getBankAccount(100);
    expect(bankAccountIntance.getBalance()).toBe(100);
    // Write your test here
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const bankAccountIntance = getBankAccount(100);
    expect(bankAccountIntance.getBalance()).toBe(100);
    expect(() => bankAccountIntance.withdraw(200)).toThrow(
      `Insufficient funds: cannot withdraw more than ${bankAccountIntance.getBalance()}`,
    );
  });

  test('should throw error when transferring more than balance', () => {
    // Write your test here
    const bankAccountIntance = getBankAccount(100);
    const secondBankAccountIntance = getBankAccount(200);
    expect(bankAccountIntance.getBalance()).toBe(100);
    expect(() =>
      bankAccountIntance.transfer(200, secondBankAccountIntance),
    ).toThrow(
      `Insufficient funds: cannot withdraw more than ${bankAccountIntance.getBalance()}`,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const bankAccountIntance = getBankAccount(100);
    expect(bankAccountIntance.getBalance()).toBe(100);
    expect(() => bankAccountIntance.transfer(200, bankAccountIntance)).toThrow(
      `Transfer failed`,
    );
  });

  test('should deposit money', () => {
    // Write your test here
    const bankAccountIntance = getBankAccount(100);
    bankAccountIntance.deposit(200);
    expect(bankAccountIntance.getBalance()).toBe(300);
  });

  test('should withdraw money', () => {
    const bankAccountIntance = getBankAccount(200);
    bankAccountIntance.withdraw(100);
    expect(bankAccountIntance.getBalance()).toBe(100);
    // Write your test here
  });

  test('should transfer money', () => {
    const bankAccountIntance = getBankAccount(400);
    const secondBankAccountIntance = getBankAccount(200);
    expect(bankAccountIntance.getBalance()).toBe(400);
    expect(secondBankAccountIntance.getBalance()).toBe(200);
    bankAccountIntance.transfer(200, secondBankAccountIntance);
    expect(secondBankAccountIntance.getBalance()).toBe(400);
    expect(bankAccountIntance.getBalance()).toBe(200);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    // Write your tests here
    const bankAccountIntance = getBankAccount(400);

    mockedRandom.mockReturnValueOnce(1);
    expect(bankAccountIntance.fetchBalance()).resolves.toBe(1);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    // Write your tests here
    const bankAccountIntance = getBankAccount(400);
    mockedRandom.mockReturnValueOnce(450).mockReturnValueOnce(1);
    await bankAccountIntance.synchronizeBalance();

    expect(bankAccountIntance.getBalance()).toBe(450);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const bankAccountIntance = getBankAccount(400);
    mockedRandom.mockReturnValueOnce(50).mockReturnValueOnce(0);

    await expect(bankAccountIntance.synchronizeBalance()).rejects.toThrowError(
      'Synchronization failed',
    );
  });
});
