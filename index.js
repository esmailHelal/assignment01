'use strict';

const {
  customMap,
  customFilter,
  customReduce,
  groupBy,
  deepClone,
  once,
  memoize,
  compose,
  flattenArray
} = require('./utils');

const {
  createCounter,
  createSecretHolder,
  pipeAsync,
} = require('./closures');

const { createEmitter } = require('./emitter');

function main() {
    console.log('customMap:', customMap([1, 2, 3, 4], (x) => x * 2));
    console.log('customFilter:', customFilter([1, 2, 3, 4, 5], (x) => x % 2 === 0));
    console.log('customReduce no initial:', customReduce([10, 20, 30], (a, b) => a + b));
    const people = [
        { name: 'Ali', role: 'dev' },
        { name: 'Sara', role: 'design' },
        { name: 'Omar', role: 'dev' },
      ];
      console.log('groupBy by key:', groupBy(people, 'role'));
      console.log('groupBy by fn:', groupBy([1.1, 2.4, 1.9, 3.7], (n) => Math.floor(n)));

      const original = { a: 1, nested: { b: 2 }, items: [1, 2, { c: 3 }]};
      const cloned = deepClone(original);
      cloned.nested.b = 999;
      console.log('deepClone original.nested.b stays 2 ->', original.nested.b);
      console.log('deepClone cloned.nested.b ->', cloned.nested.b);

      const greetOnce = once((name) => 'hi ' + name);
      console.log('once first:', greetOnce('Ali'));
      console.log('once second:', greetOnce('Sara','Omar'));

      let calls = 0;
  const slowSquare = memoize((n) => { calls++; return n * n; });
    console.log('memoize first:', slowSquare(5));
    console.log('memoize second:', slowSquare(5));
    console.log('memoize third:', slowSquare(6));
  console.log('memoize call count (expected 2):', calls);

  const addOne = (x) => x + 1;
  const double = (x) => x * 2;
  const square = (x) => x * x;
  const composed = compose(addOne, double, square);
  console.log('compose:', composed(3));
  console.log('flattenArray:', flattenArray([1, [2, [3, [4]]]]));

  const counter = createCounter(10);
  console.log('createCounter:', counter.increment());
  console.log('createCounter:', counter.increment());
  console.log('createCounter:', counter.decrement());
  console.log('createCounter:', counter.reset());
  console.log('createCounter:', counter.value());

  const secretHolder = createSecretHolder('my secret');
  console.log('createSecretHolder:', secretHolder.getSecret());
 secretHolder.setSecret('new secret');
  console.log('createSecretHolder:', secretHolder.getSecret());

  const piped = pipeAsync(async (x) => x + 1, async (x) => x * 2, async (x) => x * x);
  piped(3).then(result => console.log('pipeAsync:', result));

  const emitter = createEmitter();

  emitter.on('login', (data) => console.log('emitter login listener 1:', data));
  emitter.on('login', (data) => console.log('emitter login listener 2:', data.user));
 

  emitter.emit('login', { user: 'Ali', time: Date.now() });
  emitter.emit('logout', 'bye');
  emitter.emit('logout', 'should not fire');
}

main();