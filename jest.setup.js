// Set global __DEV__ for React Native
global.__DEV__ = true;

// Mock expo modules first
jest.mock("expo", () => ({}));

// Mock AsyncStorage
jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    setItem: jest.fn(() => Promise.resolve()),
    getItem: jest.fn(() => Promise.resolve(null)),
    removeItem: jest.fn(() => Promise.resolve()),
    clear: jest.fn(() => Promise.resolve()),
    getAllKeys: jest.fn(() => Promise.resolve([])),
    multiGet: jest.fn(() => Promise.resolve([])),
    multiSet: jest.fn(() => Promise.resolve()),
    multiRemove: jest.fn(() => Promise.resolve()),
  },
}));

// Mock react-native-mmkv
jest.mock("react-native-mmkv", () => ({
  MMKV: jest.fn().mockImplementation(() => ({
    getString: jest.fn(),
    set: jest.fn(),
    delete: jest.fn(),
    clearAll: jest.fn(),
    contains: jest.fn(() => false),
    getAllKeys: jest.fn(() => []),
  })),
}));

// Mock expo-router
jest.mock("expo-router", () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  })),
  useLocalSearchParams: jest.fn(() => ({})),
  Redirect: jest.fn(() => null),
  Link: jest.fn(({ children }) => children),
}));

// Mock Alert
jest.mock("react-native/Libraries/Alert/Alert", () => ({
  alert: jest.fn(),
}));

// Mock the server module
jest.mock("@/server", () => ({
  api: {
    auth: {
      login: jest.fn(),
      logout: jest.fn(),
      register: jest.fn(),
      me: jest.fn(),
      refreshToken: jest.fn(),
    },
    users: {
      getPending: jest.fn(),
      getAll: jest.fn(),
      approve: jest.fn(),
      reject: jest.fn(),
    },
    vacations: {
      create: jest.fn(),
      getMyRequests: jest.fn(),
      getById: jest.fn(),
      getPending: jest.fn(),
      getAll: jest.fn(),
      review: jest.fn(),
    },
  },
  database: {
    users: {},
    vacations: {},
    session: {
      getUser: jest.fn(),
      setUser: jest.fn(),
      getToken: jest.fn(),
      setToken: jest.fn(),
      clear: jest.fn(),
    },
    clear: jest.fn(),
  },
  storage: {
    getString: jest.fn(),
    set: jest.fn(),
    delete: jest.fn(),
  },
}));

// Mock Zustand store
jest.mock("@/store", () => ({
  useAuthStore: jest.fn((selector) => {
    const state = {
      user: null,
      token: null,
      setAuth: jest.fn(),
      clearAuth: jest.fn(),
    };
    return typeof selector === "function" ? selector(state) : state;
  }),
  authSelectors: {
    user: (state) => state.user,
    token: (state) => state.token,
    isAuthenticated: (state) => !!state.token,
    role: (state) => state.user?.role,
  },
}));

// Global test utilities
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
