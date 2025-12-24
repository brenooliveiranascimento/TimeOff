import { MMKV } from "react-native-mmkv";
import type { StateStorage } from "zustand/middleware";

const storage = new MMKV();

export function createMMKVStorage(): StateStorage {
  return {
    getItem: (name: string): string | null => {
      const value = storage.getString(name);
      return value ?? null;
    },
    setItem: (name: string, value: string): void => {
      storage.set(name, value);
    },
    removeItem: (name: string): void => {
      storage.delete(name);
    },
  };
}
