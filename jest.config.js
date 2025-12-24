module.exports = {
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(@react-native|react-native|expo|@expo|@tanstack)/)",
  ],
  moduleNameMapper: {
    "^@/server$": "<rootDir>/server/index.ts",
    "^@/server/(.*)$": "<rootDir>/server/$1",
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testMatch: ["**/__tests__/**/*.(test|spec).(ts|tsx|js|jsx)"],
  collectCoverageFrom: [
    "src/services/**/*.{ts,tsx}",
    "src/features/**/*.{ts,tsx}",
    "src/mutations/**/*.{ts,tsx}",
    "src/queries/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!**/node_modules/**",
  ],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  testPathIgnorePatterns: ["/node_modules/", "/android/", "/ios/"],
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
};
