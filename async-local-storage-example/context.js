// context.js
import { AsyncLocalStorage } from "node:async_hooks";

const asyncLocalStorage = new AsyncLocalStorage();

export function runWithContext(store, callback) {
  return asyncLocalStorage.run(store, callback);
}

export function getContext() {
  return asyncLocalStorage.getStore();
}