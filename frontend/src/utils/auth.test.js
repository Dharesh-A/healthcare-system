import { 
  setToken, 
  getToken, 
  setUser, 
  getUser, 
  isAuthenticated, 
  getUserRole,
  isPatient,
  isProvider 
} from './auth';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

describe('Auth Utils', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
  });

  test('setToken should store token in localStorage', () => {
    const token = 'test-token';
    setToken(token);
    expect(localStorageMock.setItem).toHaveBeenCalledWith('token', token);
  });

  test('getToken should retrieve token from localStorage', () => {
    const token = 'test-token';
    localStorageMock.getItem.mockReturnValue(token);
    
    const result = getToken();
    expect(result).toBe(token);
    expect(localStorageMock.getItem).toHaveBeenCalledWith('token');
  });

  test('isAuthenticated should return true when token and user exist', () => {
    localStorageMock.getItem.mockImplementation((key) => {
      if (key === 'token') return 'test-token';
      if (key === 'user') return JSON.stringify({ id: 1, role: 'PATIENT' });
      return null;
    });

    expect(isAuthenticated()).toBe(true);
  });

  test('isPatient should return true for PATIENT role', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify({ role: 'PATIENT' }));
    expect(isPatient()).toBe(true);
  });

  test('isProvider should return true for DOCTOR role', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify({ role: 'DOCTOR' }));
    expect(isProvider()).toBe(true);
  });
});