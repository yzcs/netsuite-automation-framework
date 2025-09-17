// Example Jest test for SuiteScript mock
test('Sales order creation mock', () => {
    const salesOrder = { id: 123, status: 'Created' };
    expect(salesOrder.status).toBe('Created');
});
