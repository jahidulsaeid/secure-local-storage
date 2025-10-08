import { BrowserFingerprinting } from '../fingerprinting';
import { FingerprintProperty } from '../types';

// Mock browser APIs
Object.defineProperty(window, 'navigator', {
  value: {
    userAgent: 'Mozilla/5.0 (Test Browser)',
    language: 'en-US',
    cookieEnabled: true,
    plugins: [
      { name: 'Test Plugin 1' },
      { name: 'Test Plugin 2' },
    ],
  },
  writable: true,
});

Object.defineProperty(window, 'screen', {
  value: {
    width: 1920,
    height: 1080,
    colorDepth: 24,
  },
  writable: true,
});

Object.defineProperty(window, 'location', {
  value: {
    hostname: 'localhost',
  },
  writable: true,
});

// Mock canvas with proper typing
const mockCanvasContext = {
  font: '',
  fillStyle: '',
  textBaseline: 'top' as CanvasTextBaseline,
  fillRect: jest.fn(),
  fillText: jest.fn(),
  measureText: jest.fn(() => ({ width: 100 } as TextMetrics)),
} as Partial<CanvasRenderingContext2D>;

(HTMLCanvasElement.prototype.getContext as jest.Mock) = jest.fn(() => mockCanvasContext);
HTMLCanvasElement.prototype.toDataURL = jest.fn(() => 'data:image/png;base64,test');

describe('BrowserFingerprinting', () => {
  let fingerprinting: BrowserFingerprinting;

  beforeEach(() => {
    fingerprinting = new BrowserFingerprinting();
  });

  describe('generateFingerprint', () => {
    it('should generate a complete fingerprint', () => {
      const fingerprint = fingerprinting.generateFingerprint();

      expect(fingerprint).toHaveProperty('userAgent');
      expect(fingerprint).toHaveProperty('screenPrint');
      expect(fingerprint).toHaveProperty('plugins');
      expect(fingerprint).toHaveProperty('fonts');
      expect(fingerprint).toHaveProperty('localStorage');
      expect(fingerprint).toHaveProperty('sessionStorage');
      expect(fingerprint).toHaveProperty('timeZone');
      expect(fingerprint).toHaveProperty('language');
      expect(fingerprint).toHaveProperty('systemLanguage');
      expect(fingerprint).toHaveProperty('cookie');
      expect(fingerprint).toHaveProperty('canvas');
      expect(fingerprint).toHaveProperty('hostname');
    });

    it('should generate consistent fingerprints', () => {
      const fingerprint1 = fingerprinting.generateFingerprint();
      const fingerprint2 = fingerprinting.generateFingerprint();

      expect(fingerprint1).toEqual(fingerprint2);
    });

    it('should respect disabled keys', () => {
      const disabledKeys: FingerprintProperty[] = ['UserAgent', 'ScreenPrint'];
      const fingerprintingWithDisabled = new BrowserFingerprinting(disabledKeys);
      
      const fingerprint = fingerprintingWithDisabled.generateFingerprint();

      expect(fingerprint.userAgent).toBe('');
      expect(fingerprint.screenPrint).toBe('');
      expect(fingerprint.plugins).not.toBe(''); // Should still be enabled
    });
  });

  describe('fingerprintToString', () => {
    it('should convert fingerprint to string', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      const fingerprintString = fingerprinting.fingerprintToString(fingerprint);

      expect(typeof fingerprintString).toBe('string');
      expect(fingerprintString.length).toBeGreaterThan(0);
      expect(fingerprintString).toContain('|'); // Should contain delimiters
    });

    it('should produce consistent strings', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      const string1 = fingerprinting.fingerprintToString(fingerprint);
      const string2 = fingerprinting.fingerprintToString(fingerprint);

      expect(string1).toBe(string2);
    });
  });

  describe('browser-specific properties', () => {
    it('should capture user agent', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(fingerprint.userAgent).toBe('Mozilla/5.0 (Test Browser)');
    });

    it('should capture screen dimensions', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(fingerprint.screenPrint).toBe('1920x1080x24');
    });

    it('should capture language', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(fingerprint.language).toBe('en-US');
    });

    it('should capture hostname', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(fingerprint.hostname).toBe('localhost');
    });

    it('should capture localStorage availability', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(typeof fingerprint.localStorage).toBe('boolean');
    });

    it('should capture cookie support', () => {
      const fingerprint = fingerprinting.generateFingerprint();
      expect(fingerprint.cookie).toBe(true);
    });
  });
});
