// Test setup file
import 'jest-environment-jsdom';

// Mock globalThis to ensure compatibility
if (typeof globalThis === 'undefined') {
  (global as { globalThis?: typeof global }).globalThis = global;
}

// Mock browser APIs that might not be available in JSDOM
if (typeof window !== 'undefined') {
  // Mock Intl if not available
  if (!window.Intl) {
    (window as { Intl?: typeof Intl }).Intl = {
      DateTimeFormat: (): { resolvedOptions: () => { timeZone: string } } => ({
        resolvedOptions: (): { timeZone: string } => ({ timeZone: 'UTC' }),
      }),
    } as typeof Intl;
  }

  // Mock crypto API for consistent test results
  if (!window.crypto) {
    Object.defineProperty(window, 'crypto', {
      value: {
        getRandomValues: (arr: Uint8Array): Uint8Array => {
          // Use deterministic values for testing
          for (let i = 0; i < arr.length; i++) {
            arr[i] = i % 256;
          }
          return arr;
        },
      },
    });
  }

  // Ensure localStorage is properly mocked
  if (!window.localStorage) {
    const storage = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: (key: string): string | null => storage.get(key) || null,
        setItem: (key: string, value: string): void => { storage.set(key, value); },
        removeItem: (key: string): void => { storage.delete(key); },
        clear: (): void => { storage.clear(); },
        key: (index: number): string | null => {
          const keys = Array.from(storage.keys());
          return keys[index] || null;
        },
        get length(): number { return storage.size; },
      },
    });
  }

  // Ensure sessionStorage is properly mocked
  if (!window.sessionStorage) {
    const sessionStorage = new Map<string, string>();
    Object.defineProperty(window, 'sessionStorage', {
      value: {
        getItem: (key: string): string | null => sessionStorage.get(key) || null,
        setItem: (key: string, value: string): void => { sessionStorage.set(key, value); },
        removeItem: (key: string): void => { sessionStorage.delete(key); },
        clear: (): void => { sessionStorage.clear(); },
        key: (index: number): string | null => {
          const keys = Array.from(sessionStorage.keys());
          return keys[index] || null;
        },
        get length(): number { return sessionStorage.size; },
      },
    });
  }
}

// Global test utilities
(global as { TextEncoder?: typeof TextEncoder; TextDecoder?: typeof TextDecoder }).TextEncoder = TextEncoder;
(global as { TextEncoder?: typeof TextEncoder; TextDecoder?: typeof TextDecoder }).TextDecoder = TextDecoder;
