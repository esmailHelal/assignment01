'use strict';

function createCounter(initial = 0, step = 1) {
  if (typeof initial !== 'number' || Number.isNaN(initial)) {
    throw new TypeError('createCounter: initial must be a number');
  }
  if (typeof step !== 'number' || Number.isNaN(step)) {
    throw new TypeError('createCounter: step must be a number');
  }

  let count = initial;

  return {
    increment() {
      count += step;
      return count;
    },
    decrement() {
      count -= step;
      return count;
    },
    reset() {
      count = initial;
      return count;
    },
    value() {
      return count;
    },
  };
}

function createSecretHolder(secret) {
  let storedSecret = secret;

  return {
    getSecret() {
      return storedSecret;
    },
    setSecret(next) {
      storedSecret = next;
    },
  };
}

function pipeAsync(...fns) {
  for (let i = 0; i < fns.length; i++) {
    if (typeof fns[i] !== 'function') {
      throw new TypeError('pipeAsync: every argument must be a function');
    }
  }

  return async function piped(input) {
    let value = input;
   
    for (let i = 0; i < fns.length; i++) {
      value = await fns[i](value);
     
    }
   
    return value;
  };
}

module.exports = {
  createCounter,
  createSecretHolder,
  pipeAsync,
};
