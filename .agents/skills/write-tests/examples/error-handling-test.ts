import { jest } from '@jest/globals';

// Example Service
class PaymentProcessor {
  constructor(private readonly gateway: any, private readonly logger: any) { }

  async process(orderId: string, amount: number): Promise<boolean> {
    try {
      if (amount <= 0) {
        throw new Error('Invalid amount');
      }

      await this.gateway.charge(orderId, amount);
      return true;

    } catch (error: any) {
      // Flow Control: CATCH block logic

      // If it's a known logic error, rethrow
      if (error.message === 'Invalid amount') {
        throw error;
      }

      // If it's an external gateway error, log and return false (don't crash)
      this.logger.error('Payment failed', error);
      return false;
    }
  }
}

// TESTS
describe('PaymentProcessor Error Handling', () => {
  let service: PaymentProcessor;
  let mockGateway: any;
  let mockLogger: any;

  beforeEach(() => {
    mockGateway = { charge: jest.fn() };
    mockLogger = { error: jest.fn() };
    service = new PaymentProcessor(mockGateway, mockLogger);
    jest.clearAllMocks();
  });

  // 1. TRY block success
  it('should return true when payment succeeds', async () => {
    mockGateway.charge.mockResolvedValue({ success: true });

    const result = await service.process('order-1', 500);

    expect(result).toBe(true);
    expect(mockLogger.error).not.toHaveBeenCalled();
  });

  // 2. CATCH block - Rethrow specific error
  it('should rethrow error if amount is invalid', async () => {
    await expect(service.process('order-1', -10)).rejects.toThrow('Invalid amount');
    expect(mockGateway.charge).not.toHaveBeenCalled();
  });

  // 3. CATCH block - Handle external error gracefully
  it('should log error and return false if gateway fails', async () => {
    // Arrange: Force the TRY block to fail at gateway call
    const gwError = new Error('Gateway Timeout');
    mockGateway.charge.mockRejectedValue(gwError);

    // Act
    const result = await service.process('order-1', 500);

    // Assert
    expect(result).toBe(false); // Checked that it didn't throw
    expect(mockLogger.error).toHaveBeenCalledWith('Payment failed', gwError); // Checked side effect
  });
});
