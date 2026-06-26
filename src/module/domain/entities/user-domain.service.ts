export class UserDomainService {
  generateId(): string {
    return crypto.randomUUID();
  }

  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
