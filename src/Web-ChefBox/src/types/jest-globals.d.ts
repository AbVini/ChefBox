declare module '@jest/globals' {
  export interface Mock<T = any> {
    mockReturnValue(val: T): Mock<T>;
    mockImplementation(fn: (...args: any[]) => T): Mock<T>;
    mockRestore(): void;
  }

  export const jest: {
    fn(): Mock;
    mock(moduleName: string, factory?: () => any): void;
    requireActual(moduleName: string): any;
    clearAllMocks(): void;
    spyOn(object: any, method: string, accessType?: 'get' | 'set'): Mock;
    Mock: Mock;
  };
  
  export const describe: (name: string, fn: () => void) => void;
  export const beforeEach: (fn: () => void) => void;
  export const test: (name: string, fn: () => void) => void;
  export const expect: (actual: any) => any;
} 