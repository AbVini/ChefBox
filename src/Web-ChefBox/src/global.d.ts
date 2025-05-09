// global.d.ts
import { jest } from '@jest/globals';

declare global {
  const jest: typeof jest;
  function describe(name: string, fn: () => void): void;
  function beforeEach(fn: () => void): void;
  function test(name: string, fn: () => void): void;
  function expect(actual: any): any;
} 