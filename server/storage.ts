import AsyncStorage from "@react-native-async-storage/async-storage";

type StorageData = Record<string, string>;

let memoryCache: StorageData = {};
let isInitialized = false;

async function initialize(): Promise<void> {
  if (isInitialized) return;

  const keys = await AsyncStorage.getAllKeys();
  const pairs = await AsyncStorage.multiGet(keys);

  pairs.forEach(([key, value]) => {
    if (value !== null) {
      memoryCache[key] = value;
    }
  });

  isInitialized = true;
}

export const storage = {
  initialize,

  isReady: () => isInitialized,

  getString: (key: string): string | undefined => {
    return memoryCache[key];
  },

  set: (key: string, value: string): void => {
    memoryCache[key] = value;
    AsyncStorage.setItem(key, value);
  },

  delete: (key: string): void => {
    delete memoryCache[key];
    AsyncStorage.removeItem(key);
  },

  clearAll: (): void => {
    memoryCache = {};
    AsyncStorage.clear();
  },

  getAllKeys: (): string[] => {
    return Object.keys(memoryCache);
  },
};
