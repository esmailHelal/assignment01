'use strict';

function isArray(value) {
    return Array.isArray(value);
  }
  
  function isFunction(value) {
    return typeof value === 'function';
  }

  function customMap(arr, fn) {
    if (!isArray(arr)) throw new TypeError('customMap: first argument must be an array');
    if (!isFunction(fn)) throw new TypeError('customMap: second argument must be a function');
  
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      result[i] = fn(arr[i]);
    }
    return result;
  }
  
  function customFilter(arr, fn) {
    if (!isArray(arr)) throw new TypeError('customFilter: first argument must be an array');
    if (!isFunction(fn)) throw new TypeError('customFilter: second argument must be a function');
  
    const result = [];
    let writeIndex = 0;
    for (let i = 0; i < arr.length; i++) {
      if (fn(arr[i])) {
        result[writeIndex++] = arr[i];
      }
    }
    return result;
  }

 

function customReduce(arr, fn, initial = 0) {
  if (!isArray(arr)) throw new TypeError('customReduce: first argument must be an array');
  if (!isFunction(fn)) throw new TypeError('customReduce: second argument must be a function');

  let startIndex = 0;
  let acc=initial;

 
  for (let i = startIndex; i < arr.length; i++) {
    acc = fn(acc, arr[i]);
  }
  return acc;
}

function groupBy(arr, keyOrFn) {
    if (!isArray(arr)) throw new TypeError('groupBy: first argument must be an array');
    if (typeof keyOrFn !== 'string' && !isFunction(keyOrFn)) {
      throw new TypeError('groupBy: second argument must be a string key or a function');
    }
  
    const getKey = isFunction(keyOrFn)
      ? keyOrFn
      : (item) => (item == null ? undefined : item[keyOrFn]);
  
    const result = {};
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      const rawKey = getKey(item);
      const key = String(rawKey);
      if (!Object.hasOwn(result, key)) {
        result[key] = [];
      }
      result[key][result[key].length] = item;
    }
    return result;
  }

  function deepClone(value, seen = new Map()) {
    if (value === null || typeof value !== 'object') {
      return value;
    }
  
    if (seen.has(value)) return seen.get(value);
  
    const cloned = isArray(value) ? [] : {};
    seen.set(value, cloned);
  
    for (const key of Object.keys(value)) {
      cloned[key] = deepClone(value[key], seen);
    }
    return cloned;
  }

  function once(fn) {
    if (!isFunction(fn)) throw new TypeError('once: argument must be a function');
  
    let called = false;
    let cached;
    return function onceWrapped(...args) {
     
      if (!called) {
        called = true;
        cached = fn.apply(this, args);
      }
      return cached;
    };
  }

  function memoize(fn) {
    if (!isFunction(fn)) throw new TypeError('memoize: argument must be a function');
  
    const cache = new Map();
    return function memoized(...args) {
      const key = JSON.stringify(args);
      if (cache.has(key)) return cache.get(key);
      const result = fn.apply(this, args);
      cache.set(key, result);
      return result;
    };
  }

  function compose(...fns) {
    for (let i = 0; i < fns.length; i++) {
      if (!isFunction(fns[i])) {
        throw new TypeError('compose: every argument must be a function');
      }
    }
  
    if (fns.length === 0) {
      return (x) => x;
    }
    return function (input) {
      let result = input;
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
      return result;
    };
  }

  function flattenArray(arr) {
    const result = [];
    for (const item of arr) {
      if (isArray(item)) {
        for (const v of flattenArray(item)) {
          result.push(v);
        }
      } else {
        result.push(item);
      }
    }
    return result;
  }


  module.exports = {
    customMap,
    customFilter,
    customReduce,
    groupBy,
    deepClone,
    once,
    memoize,
    compose,
    flattenArray
   
  };