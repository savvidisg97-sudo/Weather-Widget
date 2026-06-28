import '@testing-library/jest-dom';
import { vi } from 'vitest';

// 1. Create a fake localStorage object
const localStorageMock = {
  getItem: vi.fn(() => null), // Returns null so your app safely falls back to 'metric' & 'light' defaults
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

// 2. Attach it to the global test environment
vi.stubGlobal('localStorage', localStorageMock);