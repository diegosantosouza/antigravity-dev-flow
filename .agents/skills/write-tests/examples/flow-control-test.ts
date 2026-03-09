import { jest } from '@jest/globals';

// Example Service to Test
class DiscountService {
  constructor(private readonly userRepo: any) { }

  async calculate(userId: string, amount: number): Promise<number> {
    const user = await this.userRepo.findById(userId);

    // Flow Control: IF
    if (!user) {
      throw new Error('User not found');
    }

    // Flow Control: SWITCH (or multiple IFs)
    let discount = 0;
    switch (user.type) {
      case 'PREMIUM':
        discount = 0.20; // 20%
        break;
      case 'VIP':
        discount = 0.50; // 50%
        break;
      default:
        discount = 0;
    }

    // Flow Control: IF within logic
    if (amount > 1000) {
      discount += 0.05; // Extra 5% for high value
    }

    return amount * (1 - discount);
  }
}

// TESTS
describe('DiscountService Flow Control', () => {
  let service: DiscountService;
  let mockUserRepo: any;

  beforeEach(() => {
    mockUserRepo = {
      findById: jest.fn(),
    };
    service = new DiscountService(mockUserRepo);
    jest.clearAllMocks();
  });

  // 1. IF (!user): Error Path
  it('should throw error if user is not found', async () => {
    mockUserRepo.findById.mockResolvedValue(null);

    await expect(service.calculate('123', 100)).rejects.toThrow('User not found');
  });

  // 2. SWITCH (default): Happy Path - Standard User
  it('should apply no discount for standard users', async () => {
    mockUserRepo.findById.mockResolvedValue({ type: 'STANDARD' });

    const result = await service.calculate('123', 100);

    expect(result).toBe(100); // 100 * (1 - 0)
  });

  // 3. SWITCH (PREMIUM)
  it('should apply 20% discount for PREMIUM users', async () => {
    mockUserRepo.findById.mockResolvedValue({ type: 'PREMIUM' });

    const result = await service.calculate('123', 100);

    expect(result).toBe(80); // 100 * (1 - 0.20)
  });

  // 4. SWITCH (VIP)
  it('should apply 50% discount for VIP users', async () => {
    mockUserRepo.findById.mockResolvedValue({ type: 'VIP' });

    const result = await service.calculate('123', 100);

    expect(result).toBe(50); // 100 * (1 - 0.50)
  });

  // 5. IF (amount > 1000) - Nested Logic
  it('should apply extra 5% discount for high value orders (Premium)', async () => {
    mockUserRepo.findById.mockResolvedValue({ type: 'PREMIUM' });

    // Base 20% + Extra 5% = 25%
    const result = await service.calculate('123', 2000);

    expect(result).toBe(1500); // 2000 * (1 - 0.25)
  });
});
