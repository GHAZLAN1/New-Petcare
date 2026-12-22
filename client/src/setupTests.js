import '@testing-library/jest-dom/vitest';

import { vi, beforeEach } from 'vitest';

const storage = new Map();

vi.stubGlobal('localStorage', {

  getItem: (key) => storage.get(key) ?? null,

  setItem: (key, value) => storage.set(key, String(value)),

  removeItem: (key) => storage.delete(key),

  clear: () => storage.clear(),

});

beforeEach(() => {

  localStorage.clear();

});
 