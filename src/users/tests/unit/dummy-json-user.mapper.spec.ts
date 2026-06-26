import {
  joinFullName,
  splitFullName,
  toCreatePayload,
  toDomainUser,
} from '@users/infrastructure/adapters/dummy-json-user.mapper';
import { User } from '@users/domain/entities/user.entity';

describe('dummy-json-user.mapper', () => {
  it('splits and joins full names', () => {
    expect(splitFullName('Muhammad Ovi')).toEqual({
      firstName: 'Muhammad',
      lastName: 'Ovi',
    });
    expect(joinFullName('Muhammad', 'Ovi')).toBe('Muhammad Ovi');
  });

  it('maps API users into domain users', () => {
    const user = toDomainUser({
      id: 2,
      firstName: 'Michael',
      lastName: 'Owais',
      email: 'michael.owais@x.dummyjson.com',
      company: { department: 'admin' },
    });

    expect(user.id.value).toBe('2');
    expect(user.name).toBe('Michael Owais');
    expect(user.role.value).toBe('admin');
  });

  it('maps domain users into create payloads', () => {
    const user = User.reconstitute('1', 'Muhammad Ovi', 'ovi@example.com', 'editor');
    const payload = toCreatePayload(user);

    expect(payload).toEqual({
      firstName: 'Muhammad',
      lastName: 'Ovi',
      email: 'ovi@example.com',
      company: { department: 'editor' },
    });
  });
});
