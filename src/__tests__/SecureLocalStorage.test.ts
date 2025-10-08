import { SecureLocalStorage } from '../SecureLocalStorage';

// Mock localStorage for testing
const mockLocalStorage = ((): Storage => {
  let store: Record<string, string> = {};

  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
    key: jest.fn((index: number) => {
      const keys = Object.keys(store);
      return keys[index] || null;
    }),
    get length(): number {
      return Object.keys(store).length;
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

describe('SecureLocalStorage', () => {
  let secureStorage: SecureLocalStorage;

  beforeEach(() => {
    mockLocalStorage.clear();
    jest.clearAllMocks();
    secureStorage = SecureLocalStorage.getInstance({
      hashKey: 'test-key',
      prefix: 'test_',
      debug: false,
    });
  });

  describe('setItem and getItem', () => {
    it('should store and retrieve a string value', () => {
      const key = 'testString';
      const value = 'Hello, World!';

      secureStorage.setItem(key, value);
      const retrievedValue = secureStorage.getItem(key);

      expect(retrievedValue).toBe(value);
      expect(mockLocalStorage.setItem).toHaveBeenCalled();
    });

    it('should store and retrieve a number value', () => {
      const key = 'testNumber';
      const value = 42;

      secureStorage.setItem(key, value);
      const retrievedValue = secureStorage.getItem(key);

      expect(retrievedValue).toBe(value);
      expect(typeof retrievedValue).toBe('number');
    });

    it('should store and retrieve a boolean value', () => {
      const key = 'testBoolean';
      const value = true;

      secureStorage.setItem(key, value);
      const retrievedValue = secureStorage.getItem(key);

      expect(retrievedValue).toBe(value);
      expect(typeof retrievedValue).toBe('boolean');
    });

    it('should store and retrieve an object value', () => {
      const key = 'testObject';
      const value = { name: 'John', age: 30, active: true };

      secureStorage.setItem(key, value);
      const retrievedValue = secureStorage.getItem(key);

      expect(retrievedValue).toEqual(value);
      expect(typeof retrievedValue).toBe('object');
    });

    it('should store and retrieve null value', () => {
      const key = 'testNull';
      const value = null;

      secureStorage.setItem(key, value);
      const retrievedValue = secureStorage.getItem(key);

      expect(retrievedValue).toBe(value);
    });

    it('should return null for non-existent key', () => {
      const retrievedValue = secureStorage.getItem('nonExistentKey');
      expect(retrievedValue).toBe(null);
    });
  });

  describe('removeItem', () => {
    it('should remove an item from storage', () => {
      const key = 'testRemove';
      const value = 'to be removed';

      secureStorage.setItem(key, value);
      expect(secureStorage.getItem(key)).toBe(value);

      secureStorage.removeItem(key);
      expect(secureStorage.getItem(key)).toBe(null);
      expect(mockLocalStorage.removeItem).toHaveBeenCalled();
    });
  });

  describe('clear', () => {
    it('should clear all items from secure storage', () => {
      secureStorage.setItem('key1', 'value1');
      secureStorage.setItem('key2', 'value2');
      secureStorage.setItem('key3', 'value3');

      expect(secureStorage.length()).toBe(3);

      secureStorage.clear();

      expect(secureStorage.length()).toBe(0);
      expect(secureStorage.getItem('key1')).toBe(null);
      expect(secureStorage.getItem('key2')).toBe(null);
      expect(secureStorage.getItem('key3')).toBe(null);
    });
  });

  describe('keys', () => {
    it('should return all keys in storage', () => {
      secureStorage.setItem('key1', 'value1');
      secureStorage.setItem('key2', 'value2');
      secureStorage.setItem('key3', 'value3');

      const keys = secureStorage.keys();

      expect(keys).toHaveLength(3);
      expect(keys).toContain('key1');
      expect(keys).toContain('key2');
      expect(keys).toContain('key3');
    });

    it('should return empty array when no items exist', () => {
      const keys = secureStorage.keys();
      expect(keys).toHaveLength(0);
    });
  });

  describe('length', () => {
    it('should return correct length', () => {
      expect(secureStorage.length()).toBe(0);

      secureStorage.setItem('key1', 'value1');
      expect(secureStorage.length()).toBe(1);

      secureStorage.setItem('key2', 'value2');
      expect(secureStorage.length()).toBe(2);

      secureStorage.removeItem('key1');
      expect(secureStorage.length()).toBe(1);
    });
  });

  describe('singleton pattern', () => {
    it('should return the same instance', () => {
      const instance1 = SecureLocalStorage.getInstance();
      const instance2 = SecureLocalStorage.getInstance();

      expect(instance1).toBe(instance2);
    });
  });

  describe('data encryption', () => {
    it('should encrypt data in localStorage', () => {
      const key = 'encryptedTest';
      const value = 'sensitive data';

      secureStorage.setItem(key, value);

      // Check that the raw localStorage value is encrypted (not the original value)
      const storageKey = 'test_' + key;
      const rawStoredValue = mockLocalStorage.getItem(storageKey);
      
      expect(rawStoredValue).toBeDefined();
      expect(rawStoredValue).not.toBe(value);
      expect(rawStoredValue).not.toContain(value);
    });
  });
});
