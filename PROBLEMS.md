# Assignment 1 — Problems

## utils.js

### 1. customMap
Re-implement `Array.prototype.map` without using it.

### 2. customFilter
Re-implement `Array.prototype.filter` without using it.

### 3. customReduce
Re-implement `Array.prototype.reduce` without using it.

### 4. groupBy
Group array items by a key string or a function that returns a key.

### 5. deepClone
Deep-clone an object or array, including nested structures. No circular-reference leaks.

### 6. once
Wrap a function so it only executes on the first call. All later calls return the cached result.

### 7. memoize
Cache a function's return value by its arguments.

### 8. compose
Combine multiple functions right-to-left into a single function: `compose(f, g, h)(x)` → `f(g(h(x)))`.

### 9. flattenArray
Flatten a nested array into a single flat array.

---

## closures.js

### 10. createCounter
Return an object with `increment`, `decrement`, `reset`, and `value` methods. State is private via closure.

### 11. createSecretHolder
Return an object with `getSecret` and `setSecret`. The secret is private via closure.

### 12. pipeAsync
Pipe a value through a series of async functions left-to-right: `pipeAsync(f, g, h)(x)` → `await h(await g(await f(x)))`.

---

## emitter.js

### 13. Event Emitter
Build a small pub/sub system with:
- `on(event, callback)` — register a listener
- `emit(event, data)` — call all listeners for an event
