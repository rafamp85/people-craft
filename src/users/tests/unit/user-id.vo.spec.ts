import { UserId } from '@users/domain/value-objects/user-id.vo';

describe('UserId', () => {
  it('creates a valid id', () => {
    expect(UserId.create('user-1').value).toBe('user-1');
  });

  it('rejects empty ids', () => {
    expect(() => UserId.create('  ')).toThrow('UserId cannot be empty');
  });
});
