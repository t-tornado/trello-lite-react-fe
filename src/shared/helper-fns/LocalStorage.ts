const getItem = (key: string) => {
  const storage = localStorage;
  const item = storage.getItem(key);
  console.log("getItem", { key, item }, "LocalStorage");
  return item ? JSON.parse(item) : null;
};

const setItem = (key: string, value: any) => {
  const storage = localStorage;
  storage.setItem(key, JSON.stringify(value));
};

const removeItem = (key: string) => {
  const storage = localStorage;
  storage.removeItem(key);
};

const clear = () => {
  const storage = localStorage;
  storage.clear();
};

export const LocalStorage = {
  getItem,
  setItem,
  removeItem,
  clear,
  key: localStorage.key,
  length: localStorage.length,
};

export type StorageType = typeof LocalStorage;
