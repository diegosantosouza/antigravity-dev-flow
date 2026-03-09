---
name: Write Tests for Flow Control
description: Guide to writing comprehensive unit tests focusing on flow control (if, switch, try/catch) and error handling using Jest.
---

# Write Tests for Flow Control

This skill guides you through the process of writing unit tests that specifically target execution flow changes and potential error states. This is critical for ensuring robustness in logic that branches or handles exceptions.

## 1. Analysis

Before writing code, analyze the target function/method for **Control Flow Statements**:
*   `if` / `else if` / `else`
*   `switch` / `case`
*   `try` / `catch` / `finally`
*   `Promise.then()` / `.catch()`
*   Loops (`for`, `while`) if they contain break/continue logic based on conditions.

**Goal:** Identify every possible path through the code. Use a mental or scratchpad truth table.

## 2. Test Strategy

For each identified path, define a test case description:
*   **Happy Path:** The "normal" execution flow.
*   **Edge Cases:** Boundary values (empty arrays, nulls, limits).
*   **Error Paths:** What happens when an external dependency fails (DB error, API 500)?
*   **Branch Coverage:** Ensure every `if` and `else` block is entered at least once across your suite.

## 3. Implementation Steps

1.  **Create Test File**: Create a file named `<filename>.test.ts` in the appropriate `tests/` subdirectory (mirroring `src/`).
2.  **Mocks**: Mock all external dependencies (Repositories, Services, APIs). *Do not test the database or third-party APIs directly in unit tests.*
3.  **Setup**: Use `beforeEach` to reset mocks and instantiate the class under test.
4.  **Write Tests**:
    *   Use `describe` to group tests (e.g., by method name).
    *   Use `it` or `test` for individual cases.
    *   **AAA Pattern**: Arrange (Mock setup), Act (Call method), Assert (Expectations).

## 4. Specific Patterns

### Testing `if / else`
Ensure you have at least one test forcing the condition to `true` and one to `false`.

```typescript
it('should throw error if order is invalid (if branch)', async () => {
  // Arrange
  mockRepo.findById.mockResolvedValue(null); // Force "if (!order)"

  // Act & Assert
  await expect(service.execute(id)).rejects.toThrow('Order not found');
});

it('should process order if valid (else/main path)', async () => {
  // Arrange
  mockRepo.findById.mockResolvedValue({ id: '1' });

  // Act
  const result = await service.execute(id);

  // Assert
  expect(result).toBeDefined();
});
```

### Testing `switch`
Write a test case for each `case` statement and the `default` case.

### Testing `try / catch` (Error Handling)
Mock dependencies to throw errors to test the `catch` block.

```typescript
it('should handle database errors gracefully', async () => {
  // Arrange
  mockRepo.save.mockRejectedValue(new Error('DB Connection Failed'));

  // Act & Assert
  await expect(service.execute(data)).rejects.toThrow('DB Connection Failed');
  // OR verify it returns a wrapped error/logs it, depending on implementation
});
```

## 5. Running Tests

Use the scripts defined in `package.json`:

*   **Run all tests**: `npm test` or `npm run test`
*   **Watch mode (dev)**: `npm run test:watch`
*   **Coverage**: `npm run test:coverage`
*   **Verbose**: `npm run test:verbose`

## 6. Resources

*   **Template**: Use `.agent/skills/write-tests/resources/test-template.ts` for a quick start.
*   **Examples**: See `.agent/skills/write-tests/examples/` for full scenarios.
