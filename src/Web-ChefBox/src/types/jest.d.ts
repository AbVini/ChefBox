/// <reference types="jest" />

// Add global jest object
declare global {
  const jest: typeof import('jest');
  namespace jest {
    interface Mock<T = any, Y extends any[] = any[]> extends Function {
      mockReturnValue: (val: T) => Mock<T, Y>;
      mockImplementation: (fn: (...args: Y) => T) => Mock<T, Y>;
    }
    function fn<T = any>(): Mock<T>;
    function spyOn(object: any, method: string): Mock;
    function mock(moduleName: string, factory?: () => any): void;
    function requireActual(moduleName: string): any;
    function clearAllMocks(): void;
  }
  function describe(name: string, fn: () => void): void;
  function beforeEach(fn: () => void): void;
  function test(name: string, fn: () => void): void;
  function expect(actual: any): any;
}

declare module '@testing-library/jest-dom' {
  export {};
}

declare module '@testing-library/react' {
  export const render: any;
  export const screen: any;
  export const fireEvent: any;
  export const waitFor: any;
} 