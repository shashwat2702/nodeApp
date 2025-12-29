describe('Example Test Suite', () => {
  test('should add two numbers correctly', () => {
    const result = 2 + 2;
    expect(result).toBe(4);
  });

  test('should check string equality', () => {
    const greeting = 'Hello, TypeScript!';
    expect(greeting).toContain('TypeScript');
  });
});
