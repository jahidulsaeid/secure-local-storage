import CryptoJS from 'crypto-js';
import { StorageValue, EncryptedStorageItem } from './types';

/**
 * Encryption utility for secure data storage
 */
export class EncryptionManager {
  private secretKey: string;
  private readonly version = '1.0.0';

  constructor(secretKey: string) {
    this.secretKey = this.deriveKey(secretKey);
  }

  /**
   * Update the secret key
   */
  public updateSecretKey(newSecretKey: string): void {
    this.secretKey = this.deriveKey(newSecretKey);
  }

  /**
   * Encrypt data with type preservation
   */
  public encrypt(data: StorageValue): string {
    const item: EncryptedStorageItem = {
      data: this.serializeData(data),
      type: this.getDataType(data),
      timestamp: Date.now(),
      version: this.version,
    };

    const serialized = JSON.stringify(item);
    return CryptoJS.AES.encrypt(serialized, this.secretKey).toString();
  }

  /**
   * Decrypt data with type restoration
   */
  public decrypt(encryptedData: string): StorageValue {
    try {
      const decryptedBytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
      
      if (!decryptedText) {
        throw new Error('Failed to decrypt data');
      }

      const item: EncryptedStorageItem = JSON.parse(decryptedText);
      return this.deserializeData(item.data, item.type);
    } catch (error) {
      console.warn('Failed to decrypt data:', error);
      return null;
    }
  }

  /**
   * Validate if data was encrypted with this library
   */
  public isValidEncryptedData(encryptedData: string): boolean {
    try {
      const decryptedBytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      const decryptedText = decryptedBytes.toString(CryptoJS.enc.Utf8);
      
      if (!decryptedText) return false;
      
      const item = JSON.parse(decryptedText);
      return item && typeof item.data !== 'undefined' && typeof item.type === 'string';
    } catch {
      return false;
    }
  }

  private deriveKey(key: string): string {
    // Use PBKDF2 for key derivation
    return CryptoJS.PBKDF2(key, 'secure-local-storage-salt', {
      keySize: 256 / 32,
      iterations: 1000,
    }).toString();
  }

  private serializeData(data: StorageValue): string {
    if (data === null || data === undefined) {
      return '';
    }
    
    if (typeof data === 'object') {
      return JSON.stringify(data);
    }
    
    return String(data);
  }

  private deserializeData(serializedData: string, type: string): StorageValue {
    if (type === 'null' || serializedData === '') {
      return null;
    }

    switch (type) {
      case 'string':
        return serializedData;
      case 'number':
        return Number(serializedData);
      case 'boolean':
        return serializedData === 'true';
      case 'object':
        try {
          return JSON.parse(serializedData);
        } catch {
          return null;
        }
      default:
        return serializedData;
    }
  }

  private getDataType(data: StorageValue): string {
    if (data === null) return 'null';
    if (typeof data === 'object') return 'object';
    return typeof data;
  }
}
