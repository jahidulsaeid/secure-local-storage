import { EncryptionManager } from '../encryption';

describe('EncryptionManager', () => {
  let encryptionManager: EncryptionManager;
  const testSecretKey = 'test-secret-key-123';

  beforeEach(() => {
    encryptionManager = new EncryptionManager(testSecretKey);
  });

  describe('encrypt and decrypt', () => {
    it('should encrypt and decrypt string values', () => {
      const originalValue = 'Hello, World!';
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toBe(originalValue);
      expect(encrypted).not.toBe(originalValue);
    });

    it('should encrypt and decrypt number values', () => {
      const originalValue = 42;
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toBe(originalValue);
      expect(typeof decrypted).toBe('number');
    });

    it('should encrypt and decrypt boolean values', () => {
      const originalValue = true;
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toBe(originalValue);
      expect(typeof decrypted).toBe('boolean');
    });

    it('should encrypt and decrypt object values', () => {
      const originalValue = { name: 'John', age: 30, active: true };
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toEqual(originalValue);
      expect(typeof decrypted).toBe('object');
    });

    it('should encrypt and decrypt null values', () => {
      const originalValue = null;
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toBe(originalValue);
    });

    it('should return null for invalid encrypted data', () => {
      const invalidEncrypted = 'invalid-encrypted-data';
      const decrypted = encryptionManager.decrypt(invalidEncrypted);

      expect(decrypted).toBe(null);
    });

    it('should produce different encrypted values for same input', () => {
      const originalValue = 'test value';
      const encrypted1 = encryptionManager.encrypt(originalValue);
      const encrypted2 = encryptionManager.encrypt(originalValue);

      // Different encrypted values due to IV
      expect(encrypted1).not.toBe(encrypted2);
      
      // But both should decrypt to the same value
      expect(encryptionManager.decrypt(encrypted1)).toBe(originalValue);
      expect(encryptionManager.decrypt(encrypted2)).toBe(originalValue);
    });
  });

  describe('isValidEncryptedData', () => {
    it('should validate correctly encrypted data', () => {
      const originalValue = 'test data';
      const encrypted = encryptionManager.encrypt(originalValue);

      expect(encryptionManager.isValidEncryptedData(encrypted)).toBe(true);
    });

    it('should reject invalid encrypted data', () => {
      const invalidData = 'not-encrypted-data';
      
      expect(encryptionManager.isValidEncryptedData(invalidData)).toBe(false);
    });

    it('should reject encrypted data from different key', () => {
      const otherEncryption = new EncryptionManager('different-key');
      const originalValue = 'test data';
      const encrypted = otherEncryption.encrypt(originalValue);

      expect(encryptionManager.isValidEncryptedData(encrypted)).toBe(false);
    });
  });

  describe('updateSecretKey', () => {
    it('should update secret key and decrypt with new key', () => {
      const newSecretKey = 'new-secret-key-456';
      const originalValue = 'test value';

      encryptionManager.updateSecretKey(newSecretKey);
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toBe(originalValue);
    });

    it('should not decrypt data encrypted with old key after update', () => {
      const originalValue = 'test value';
      const encryptedWithOldKey = encryptionManager.encrypt(originalValue);

      encryptionManager.updateSecretKey('new-key');
      const decrypted = encryptionManager.decrypt(encryptedWithOldKey);

      expect(decrypted).toBe(null);
    });
  });

  describe('complex data types', () => {
    it('should handle nested objects', () => {
      const originalValue = {
        user: {
          name: 'John',
          profile: {
            age: 30,
            active: true,
          },
        },
        items: [1, 2, 3],
      };

      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toEqual(originalValue);
    });

    it('should handle arrays', () => {
      const originalValue = ['item1', 'item2', 'item3'];
      const encrypted = encryptionManager.encrypt(originalValue);
      const decrypted = encryptionManager.decrypt(encrypted);

      expect(decrypted).toEqual(originalValue);
    });
  });
});
